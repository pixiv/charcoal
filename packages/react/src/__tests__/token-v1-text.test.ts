import { describe, expect, it } from 'vitest'
import fs from 'node:fs/promises'
import path from 'node:path'
import postcss, { type Rule } from 'postcss'
import postcssNested from 'postcss-nested'

// Design Token 1.0互換モードで、文字の大きさ・行間・太さが旧 index.css から変わらないことを検証する。
// 比較は `v1/remap.css` の値で var() を px まで展開して行う。

const legacyPath = path.resolve(
  import.meta.dirname,
  'fixtures/legacy-v1-index.css',
)
const remapPath = path.resolve(
  import.meta.dirname,
  '../../../theme/src/css/v1/remap.css',
)
const componentsDir = path.resolve(import.meta.dirname, '../components')

const TEXT_PROPS = new Set(['font-size', 'line-height', 'font-weight'])

async function getCssFiles(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const results = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(dir, entry.name)
      if (entry.isDirectory()) return getCssFiles(entryPath)
      if (entry.isFile() && entry.name.endsWith('.css')) return [entryPath]
      return []
    }),
  )
  return results.flat()
}

function customProperties(css: string): Map<string, string> {
  const defs = new Map<string, string>()
  postcss.parse(css).walkDecls(/^--/, (decl) => {
    defs.set(decl.prop, decl.value)
  })
  return defs
}

function expand(value: string, defs: Map<string, string>): string {
  const expanded = value.replace(/var\(\s*(--[\w-]+)\s*\)/g, (_, name) => {
    const def = defs.get(name as string)
    return def === undefined ? `<undefined ${name}>` : expand(def, defs)
  })
  return expanded === 'bold'
    ? '700'
    : expanded.replace(/\s+/g, ' ').replace(/\(\s+|\s+\)/g, (m) => m.trim())
}

async function textDeclarations(
  css: string,
  defs: Map<string, string>,
): Promise<Map<string, string>> {
  const { root } = await postcss([postcssNested()]).process(css, {
    from: undefined,
  })
  const map = new Map<string, string>()
  root.walkDecls((decl) => {
    if (!TEXT_PROPS.has(decl.prop) || decl.parent?.type !== 'rule') return
    const selector = (decl.parent as Rule).selector.replace(/\s+/g, ' ')
    map.set(`${selector} | ${decl.prop}`, expand(decl.value, defs))
  })
  return map
}

const remapCss = await fs.readFile(remapPath, 'utf-8')
const legacyCss = await fs.readFile(legacyPath, 'utf-8')
const componentsCss = (
  await Promise.all(
    (await getCssFiles(componentsDir)).map((file) =>
      fs.readFile(file, 'utf-8'),
    ),
  )
).join('\n')

const legacy = await textDeclarations(legacyCss, customProperties(legacyCss))
const modernDefs = new Map([
  ...customProperties(remapCss),
  ...customProperties(componentsCss),
])
const modern = await textDeclarations(componentsCss, modernDefs)

describe('Design Token 1.0互換: 文字の見た目を壊さない', () => {
  it('使用するテキストトークンは全て v1/remap.css で解決する', () => {
    const unresolved: string[] = []
    postcss.parse(componentsCss).walkDecls((decl) => {
      const value = expand(decl.value, modernDefs)
      if (value.includes('<undefined --charcoal-text-')) {
        unresolved.push(`${decl.prop}: ${value}`)
      }
    })

    expect(unresolved).toEqual([])
  })

  it('旧 index.css と font-size / line-height / font-weight が一致する', () => {
    // 旧 CSS の未定義変数は React が実行時に style で渡していたもので、CSS だけでは比較できない
    const common = [...modern.keys()].filter(
      (key) => legacy.has(key) && !legacy.get(key)?.includes('<undefined '),
    )
    const pick = (map: Map<string, string>) =>
      Object.fromEntries(common.map((key) => [key, map.get(key)]))

    expect(common.length).toBeGreaterThan(0)
    expect(pick(modern)).toEqual(pick(legacy))
  })
})
