import { expect, test } from 'vitest'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { loadTokens } from './load-tokens.mjs'
import { parseUrl } from './figma.mjs'

/**
 * A token directory shaped like a real design system: a shared palette and one file per
 * theme. Only which files are read is this script's business; what the tokens mean is
 * tested in packages/figma-describe.
 */
function tokenDir() {
  const dir = mkdtempSync(join(tmpdir(), 'tokens-'))
  const write = (file: string, json: object) =>
    writeFileSync(join(dir, file), JSON.stringify(json))
  write('base.json', {
    color: {
      'light/neutral/90': { value: 'rgba(31, 31, 31, 1)' },
      'dark/neutral/90': { value: 'rgba(228, 228, 228, 1)' },
    },
  })
  for (const theme of ['light', 'dark']) {
    write(`theme-${theme}.json`, {
      color: { 'text/default': { value: `{color.${theme}/neutral/90}` } },
    })
  }
  return dir
}

test('reads one theme, not every file that defines the same keys', () => {
  const dir = tokenDir()
  const keys = (theme: string, value: string) =>
    loadTokens(dir, theme)
      ?.byValue.get(value)
      ?.map(({ key }) => key) ?? []
  expect(keys('light', '#1f1f1f')).toContain('text/default')
  expect(keys('dark', '#1f1f1f')).not.toContain('text/default')
  expect(keys('dark', '#e4e4e4')).toContain('text/default')
})

test("without a directory it names values with charcoal's own tokens", () => {
  const keys = loadTokens(undefined, 'light')
    .byValue.get('#1f1f1f')
    ?.map(({ key }) => key)
  expect(keys).toContain('text/default')
})

test('reads the file key and node id out of a design link', () => {
  const { key, node } = parseUrl(
    'https://www.figma.com/design/ABC123/Name?node-id=36-6258',
  )
  expect(key).toBe('ABC123')
  expect(node).toBe('36:6258')
})

test('loadTokens refuses what it cannot use rather than returning nothing', () => {
  const dir = tokenDir()
  // Each of these used to produce a pack full of raw hex, which reads as "the design
  // system has no token for this" rather than "you pointed me at the wrong place".
  expect(() => loadTokens(join(tmpdir(), 'no-such-design-dir'))).toThrow(
    /no such directory/,
  )
  expect(() => loadTokens(mkdtempSync(join(tmpdir(), 'empty-')))).toThrow(
    /no Style Dictionary tokens/,
  )
  expect(() => loadTokens(dir, '')).toThrow(/--theme needs a name/)
  // A theme is matched as text, not as a pattern: a stray bracket is a typo, not a
  // regex, and carrying on with the shared files would drop every semantic token.
  expect(() => loadTokens(dir, 'l(ight')).toThrow(/No "l\(ight" theme/)
  // Nor may one name select two files — merging them is the order-dependence that
  // per-theme loading exists to avoid.
  expect(() => loadTokens(dir, 'theme')).toThrow(/matches more than one file/)
  expect(() => loadTokens(undefined, 'pixiv')).toThrow(/light and dark/)
})

test('reads the older percent-encoded node id too', () => {
  // Figma wrote ids this way for years and the links are still in circulation.
  expect(
    parseUrl('https://www.figma.com/design/ABC123/Name?node-id=36%3A6258').node,
  ).toBe('36:6258')
  // A link to no particular node is a whole-file request, not a node called "".
  expect(parseUrl('https://www.figma.com/design/ABC123/Name').node).toBe(
    undefined,
  )
})

test('the command reports a mistyped flag on one line and writes nothing', () => {
  const cli = fileURLToPath(new URL('./fetch-design.mjs', import.meta.url))
  const run = spawnSync(
    process.execPath,
    [
      cli,
      '--url',
      'https://www.figma.com/design/ABC123/x?node-id=1-2',
      '--tokens',
      tokenDir(),
      '--theme',
      'nope',
    ],
    {
      encoding: 'utf8',
      env: { ...process.env, FIGMA_TOKEN: 'x' },
    },
  )
  expect(run.status).toBe(1)
  expect(run.stdout).toBe('')
  expect(run.stderr.trim().split('\n').length).toBe(1)
  expect(run.stderr).toMatch(/No "nope" theme/)
})

test('a broken token file is named', () => {
  const dir = mkdtempSync(join(tmpdir(), 'broken-'))
  writeFileSync(join(dir, 'base.json'), '{ "color": ')
  expect(() => loadTokens(dir)).toThrow(/base\.json: /)
})
