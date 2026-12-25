import { readFileSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'
import prettier from 'prettier'
import { stringify } from 'yaml'
import { createTokenObject } from '../src/token-object/index.ts'
import type { TokenDictionary } from '../src/token-object/types.ts'

/**
 * Renders the theme as a DESIGN.md (https://github.com/google-labs-code/design.md, version
 * alpha): the v2 semantic tokens as YAML front matter, and the rules for choosing them as
 * prose. `DESIGN.md` is the snapshot of this; `vitest -u` updates it after a token change.
 */

type Tree = { [key: string]: Tree | string }
type Mode = 'light' | 'dark'

const designMdPath = fileURLToPath(new URL('../DESIGN.md', import.meta.url))
const jsonDir = fileURLToPath(new URL('../src/json', import.meta.url))
const readJson = (file: string) =>
  JSON.parse(readFileSync(join(jsonDir, file), 'utf8')) as TokenDictionary
const base = readJson('base.json')
const tokensFor = (mode: Mode) =>
  createTokenObject(readJson(`pixiv-${mode}.json`), base) as unknown as Tree

/** `{ caption: { m: '14px' } }` → `[['caption-m', '14px']]`, as the tailwind v2 preset names them. */
const flatten = (tree: Tree, prefix = ''): [string, string][] =>
  Object.entries(tree).flatMap(([key, node]) =>
    typeof node === 'string'
      ? [[prefix + key, node] as [string, string]]
      : flatten(node, `${prefix}${key}-`),
  )
const px = (value: string) => parseFloat(value)

/** A scale from smallest to largest; 0px is the absence of the property, not a step. */
const scale = (tree: Tree, prefix = '') =>
  flatten(tree, prefix)
    .filter(([, value]) => px(value) !== 0)
    .sort(([, a], [, b]) => px(a) - px(b))

const ref = (path: string) => `{${path}}`
const color = (path: string) => ref(`colors.light.${path}`)
/** The one hand-written part: the Figma tokens carry no component data. */
const button = (
  name: string,
  container: string,
  text: string,
  states = false,
) => ({
  [name]: {
    backgroundColor: color(`container.${container}.default`),
    textColor: color(text),
    typography: ref('typography.body'),
    rounded: ref('rounded.oval'),
    height: ref('spacing.target-m'),
  },
  ...(states &&
    Object.fromEntries(
      ['hover', 'press'].map((state) => [
        `${name}-${state}`,
        { backgroundColor: color(`container.${container}.${state}`) },
      ]),
    )),
})
const COMPONENTS = {
  ...button('button-default', 'secondary', 'text.default', true),
  ...button('button-primary', 'primary', 'text.on-primary.default', true),
  ...button('button-negative', 'negative', 'text.on-negative.default'),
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

const skill = readSkill('SKILL.md')

/** The body of one `##` section of SKILL.md. */
function skillSection(heading: string) {
  const marker = `\n## ${heading}\n`
  const start = skill.indexOf(marker)
  if (start === -1)
    throw new Error(`DESIGN.md: SKILL.md has no section ${heading}`)
  const body = skill.slice(start + marker.length)
  const end = body.indexOf('\n## ')
  return (end === -1 ? body : body.slice(0, end)).trim()
}

/** Rewrites skill-only wording; throws once SKILL.md no longer has it, instead of leaking it. */
function rewrite(text: string, from: string | RegExp, to: string) {
  if (!(typeof from === 'string' ? text.includes(from) : from.test(text)))
    throw new Error(`DESIGN.md: SKILL.md no longer contains ${String(from)}`)
  return text.replace(from, to)
}

function renderGuidelines() {
  const reference = (name: string) => nested(readSkill(`references/${name}.md`))
  const rules = rewrite(
    skillSection('読む前に外さないこと'),
    /^参照を開かずに.*\n+/m,
    '',
  )
  const order = rewrite(
    skillSection('判断の順番'),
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

export async function renderDesignMd(): Promise<string> {
  const light = tokensFor('light')
  const dark = tokensFor('dark')
  const text = light.text as Tree
  const weight = text['font-weight'] as Record<'bold' | 'regular', string>
  const lineHeights = Object.fromEntries(flatten(text['line-height'] as Tree))
  const fontFamily = (base.text['font-family/sans'] as { value: string }).value

  // Regular before bold, then largest first. A style that repeats another one's
  // values (caption-s-10 is caption-s) is an alias, not a style of its own.
  const styles = flatten(text['font-size'] as Tree)
    .map(([name, fontSize]) => ({
      name,
      fontSize,
      lineHeight: lineHeights[name],
      fontWeight: name.startsWith('heading') ? weight.bold : weight.regular,
    }))
    .sort(
      (a, b) =>
        px(a.fontWeight) - px(b.fontWeight) ||
        px(b.fontSize) - px(a.fontSize) ||
        px(a.lineHeight) - px(b.lineHeight),
    )
    .filter(
      (style, i, all) =>
        all.findIndex(
          (other) =>
            other.fontSize === style.fontSize &&
            other.lineHeight === style.lineHeight &&
            other.fontWeight === style.fontWeight,
        ) === i,
    )

  // component repeats layout's steps and padding is a one-off, as tailwind drops gap/padding.
  const space = light.space as Tree
  const spacing = Object.entries(space)
    .filter(([group]) => group !== 'component' && group !== 'padding')
    .flatMap(([group, steps]) => scale(steps as Tree, `${group}-`))

  const frontMatter = {
    version: 'alpha',
    name: 'charcoal',
    description:
      "pixiv's design system. Generated from @charcoal-ui/theme; do not edit by hand.",
    colors: {
      primary: (((light.color as Tree).container as Tree).primary as Tree)
        .default,
      light: light.color,
      dark: dark.color,
    },
    typography: Object.fromEntries(
      styles.map(({ name, ...style }) => [name, { fontFamily, ...style }]),
    ),
    rounded: Object.fromEntries(scale(light.radius as Tree)),
    spacing: Object.fromEntries(spacing),
    components: COMPONENTS,
  }

  const markdown = `---\n${stringify(frontMatter, { lineWidth: 0 })}---\n\n${renderGuidelines()}`
  // COMPONENTS and the prose are hand-written: fail when Figma drops a token they name.
  for (const [, path] of markdown.matchAll(
    /\{((?:colors|typography|rounded|spacing)\.[^}]+)\}/g,
  )) {
    const node = path
      .split('.')
      .reduce<unknown>(
        (node, key) => (node as Record<string, unknown> | undefined)?.[key],
        frontMatter,
      )
    if (node === undefined)
      throw new Error(`DESIGN.md: ${path} is not a token it defines`)
  }
  return prettier.format(markdown, {
    ...(await prettier.resolveConfig(designMdPath)),
    parser: 'markdown',
  })
}
