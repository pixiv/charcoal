import { expect, test } from 'vitest'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { loadTokens } from './load-tokens.mjs'
import { parseUrl } from './figma.mjs'

/** A token directory shaped like a real design system: shared palette, one file per theme. */
function tokenDir() {
  const dir = mkdtempSync(join(tmpdir(), 'tokens-'))
  writeFileSync(
    join(dir, 'base.json'),
    JSON.stringify({
      color: {
        'light/neutral/90': { value: 'rgba(31, 31, 31, 1)' },
        'dark/neutral/90': { value: 'rgba(228, 228, 228, 1)' },
        'light/blue/50': { value: '#0096fa' },
        'light/white': { value: '#ffffff' },
      },
      space: { 30: { value: '16px' }, 'component/30': { value: '16px' } },
    }),
  )
  writeFileSync(
    join(dir, 'theme-light.json'),
    JSON.stringify({
      color: {
        'text/default': { value: '{color.light/neutral/90}' },
        'icon/default': { value: '{color.text/default}' },
        'border/selected': { value: '{color.light/blue/50}' },
        'background/default': { value: '#ffffff' },
        // Several roles share one white, each with its own resting and hover value.
        'text/on-primary/default': { value: '#ffffff' },
        'text/on-primary/hover': { value: '#ffffff' },
        'text/on-on-img/default': { value: '#ffffff' },
        'container/primary/default': { value: '#0096fa' },
        // The page ground is a container too, and has no `text/on-default`.
        'container/default': { value: '#ffffff' },
        'container/on-img/default': { value: '#00000066' },
        'border-width/m': { value: '1px' },
      },
      'border-width': { m: { value: '1px' } },
    }),
  )
  writeFileSync(
    join(dir, 'theme-dark.json'),
    JSON.stringify({
      color: {
        'text/default': { value: '{color.dark/neutral/90}' },
        'background/default': { value: '#000000' },
      },
    }),
  )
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
  // Asking for no token directory at all stays silent: the pack still works, it just
  // writes literal values.
  expect(loadTokens(undefined)).toBe(undefined)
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
