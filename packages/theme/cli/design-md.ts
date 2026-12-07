import { readFileSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'
import { stringify } from 'yaml'

/**
 * Renders the theme as a DESIGN.md (https://github.com/google-labs-code/design.md, version
 * alpha): the v2 semantic tokens as YAML front matter, and the rules for choosing them as
 * prose. `DESIGN.md` is the snapshot of this; `vitest -u` updates it after a token change.
 */

type TokenTree = { [key: string]: TokenTree | { value: string } }
type Mode = 'light' | 'dark'

const jsonDir = fileURLToPath(new URL('../src/json', import.meta.url))
const readJson = (file: string): TokenTree =>
  JSON.parse(readFileSync(join(jsonDir, file), 'utf8')) as TokenTree

function flatten(tree: TokenTree, path: string[] = []): [string, string][] {
  return Object.entries(tree).flatMap(([key, node]) =>
    'value' in node && typeof node.value === 'string'
      ? [[[...path, key].join('.'), node.value] as [string, string]]
      : flatten(node as TokenTree, [...path, key]),
  )
}

function resolverFor(trees: TokenTree[]) {
  const table = new Map(trees.flatMap((tree) => flatten(tree)))
  const resolve = (
    value: string | undefined,
    depth = 0,
  ): string | undefined => {
    if (value === undefined || depth > 20) return undefined
    const reference = /^\{(.+)\}$/.exec(value)
    return reference ? resolve(table.get(reference[1]), depth + 1) : value
  }
  return { table, get: (key: string) => resolve(table.get(key)) }
}

type Nested = { [key: string]: Nested | string }

/** `container/primary/default` → nested keys. A key that is both a value and a group keeps the value as `base`. */
function nest(entries: [string, string][]): Nested {
  const root: Nested = {}
  for (const [path, value] of entries) {
    const parts = path.split('/')
    let node = root
    for (const part of parts.slice(0, -1)) {
      const next = node[part]
      if (typeof next === 'string') node[part] = { base: next }
      node = (node[part] ??= {}) as Nested
    }
    const last = parts[parts.length - 1]
    const existing = node[last]
    if (typeof existing === 'object') existing.base = value
    else node[last] = value
  }
  return root
}

const TEXT_STYLES: [name: string, key: string, weight: number][] = [
  ['body', 'body', 400],
  ['paragraph', 'paragraph', 400],
  ['caption-m', 'caption/m', 400],
  ['caption-s', 'caption/s', 400],
  ...['xxxl', 'xxl', 'xl', 'l', 'm', 's', 'xs', 'xxs', 'xxxs'].map(
    (size): [string, string, number] => [
      `heading-${size}`,
      `heading/${size}`,
      700,
    ],
  ),
]
const RADII = ['xs', 's', 'm', 'l', 'xl', 'xxl', 'oval']
const LAYOUT = [
  '10',
  '20',
  '25',
  '30',
  '40',
  '50',
  '60',
  '70',
  '80',
  '90',
  '100',
]
const TARGETS = ['xs', 's', 'm', 'l']

const ref = (path: string) => `{${path}}`
const color = (path: string) => ref(`colors.light.${path}`)
const button = (container: string, text: string) => ({
  backgroundColor: color(`container.${container}.default`),
  textColor: color(`text.${text}.default`),
  typography: ref('typography.body'),
  rounded: ref('rounded.oval'),
  height: ref('spacing.target-m'),
})
const COMPONENTS = {
  'button-default': {
    ...button('secondary', 'default'),
    textColor: color('text.default'),
  },
  'button-default-hover': {
    backgroundColor: color('container.secondary.hover'),
  },
  'button-default-press': {
    backgroundColor: color('container.secondary.press'),
  },
  'button-primary': button('primary', 'on-primary'),
  'button-primary-hover': { backgroundColor: color('container.primary.hover') },
  'button-primary-press': { backgroundColor: color('container.primary.press') },
  'button-negative': button('negative', 'on-negative'),
  'icon-button': {
    textColor: color('icon.default'),
    rounded: ref('rounded.oval'),
    size: ref('spacing.target-m'),
  },
  'text-field': {
    backgroundColor: color('container.tertiary.default'),
    textColor: color('text.default'),
    typography: ref('typography.body'),
    rounded: ref('rounded.s'),
    height: ref('spacing.target-m'),
  },
}

/** The rules come from the choosing-charcoal-tokens skill, so the two cannot drift apart. */
const skillDir = fileURLToPath(
  new URL('../../../skills/choosing-charcoal-tokens/', import.meta.url),
)
const readSkill = (file: string) => readFileSync(join(skillDir, file), 'utf8')

/** Nests a markdown body one level under a `##` section: drops its `#` title, `##` becomes `###`. */
const nested = (markdown: string) =>
  markdown
    .replace(/^# .*\n+/, '')
    .replace(/^(#{2,5}) /gm, '#$1 ')
    .trim()

/** The body of one `##` section of SKILL.md. */
function skillSection(heading: string) {
  const skill = readSkill('SKILL.md')
  const start = skill.indexOf(`\n## ${heading}\n`)
  if (start === -1)
    throw new Error(`DESIGN.md: SKILL.md has no section ${heading}`)
  const body = skill.slice(start + heading.length + 5)
  const end = body.indexOf('\n## ')
  return (end === -1 ? body : body.slice(0, end)).trim()
}

function renderProse() {
  const reference = (name: string) => nested(readSkill(`references/${name}.md`))
  const rules = skillSection('読む前に外さないこと').replace(
    /^参照を開かずに.*\n+/m,
    '',
  )
  const order = skillSection('判断の順番').replace(
    '`references/design-philosophy.md` の原則',
    'Overview の原則',
  )

  return `## Overview

charcoal は pixiv のデザインシステム。

${reference('design-philosophy')}

### トークンの名前

この文書の front matter では、色をテーマごとに \`colors.<light|dark>.<ガイドラインの名前>\` に置いている（\`container.primary.default\` → \`{colors.light.container.primary.default}\`）。コードでは CSS 変数で書き、値はテーマに合わせて切り替わる。

${skillSection('トークン名を CSS 変数に直す')}

## Colors

${reference('color')}

## Typography

${reference('typography')}

## Layout

${reference('spacing')}

## Elevation & Depth

charcoal は影ではなく、余白・背景色の差・ボーダーで階層を示す。

${reference('border')}

## Shapes

${reference('radius')}

## Components

コードでは \`@charcoal-ui/react\` のコンポーネントを使い、自前で組み直さない。front matter の \`components\` は代表的なものの色・角丸・高さで、状態は \`-hover\` / \`-press\` の別名で持つ。

## Do's and Don'ts

${rules}

### 判断の順番

${order}
`
}

export function renderDesignMd(): string {
  const base = readJson('base.json')
  const themes: Record<Mode, TokenTree> = {
    light: readJson('pixiv-light.json'),
    dark: readJson('pixiv-dark.json'),
  }

  const colors: Nested = {}
  for (const mode of Object.keys(themes) as Mode[]) {
    const { table, get } = resolverFor([base, themes[mode]])
    const entries = [...table.keys()]
      .filter((key) =>
        /^color\.(text|container|background|border|icon)\//.test(key),
      )
      .flatMap((key): [string, string][] => {
        const value = get(key)
        return value === undefined ? [] : [[key.replace(/^color\./, ''), value]]
      })
    colors[mode] = nest(entries)
  }

  const light = resolverFor([base, themes.light])
  const value = (key: string) => {
    const resolved = light.get(key)
    if (resolved === undefined)
      throw new Error(`DESIGN.md: token ${key} does not resolve`)
    return resolved
  }

  const fontFamily = value('text.font-family/sans')
  const frontMatter = {
    version: 'alpha',
    name: 'charcoal',
    description:
      "pixiv's design system. Generated from @charcoal-ui/theme; do not edit by hand.",
    colors: { primary: value('color.container/primary/default'), ...colors },
    typography: Object.fromEntries(
      TEXT_STYLES.map(([name, key, weight]) => [
        name,
        {
          fontFamily,
          fontSize: value(`text.font-size/${key}`),
          lineHeight: value(`text.line-height/${key}`),
          fontWeight: String(weight),
        },
      ]),
    ),
    rounded: Object.fromEntries(
      RADII.map((radius) => [radius, value(`radius.${radius}`)]),
    ),
    spacing: Object.fromEntries([
      ...LAYOUT.map((step) => [
        `layout-${step}`,
        value(`space.layout/${step}`),
      ]),
      ...TARGETS.map((size) => [
        `target-${size}`,
        value(`space.target/${size}`),
      ]),
    ]),
    components: COMPONENTS,
  }

  return `---\n${stringify(frontMatter, { lineWidth: 0 })}---\n\n${renderProse()}`
}
