import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { describeFigma, imageRefs, indexTokens } from './index'
import type { FigmaNode, TokenFile } from './index'

const themeFile = (path: string) =>
  readFileSync(new URL(`../../theme/src/${path}`, import.meta.url), 'utf8')

const tokensFor = (theme: 'light' | 'dark') =>
  indexTokens(
    ['base', `pixiv-${theme}`].map(
      (name) => JSON.parse(themeFile(`json/${name}.json`)) as TokenFile,
    ),
    { theme },
  )

const box = (x: number, y: number, width: number, height: number) => ({
  absoluteBoundingBox: { x, y, width, height },
})
const solid = (r: number, g: number, b: number) => ({
  fills: [{ type: 'SOLID', color: { r, g, b } }],
})

const label: FigmaNode = {
  id: '1:4',
  type: 'TEXT',
  name: 'label',
  characters: 'フォローする',
  ...box(124, 78, 84, 22),
  ...solid(1, 1, 1),
}
const screen: FigmaNode = {
  id: '1:1',
  type: 'FRAME',
  name: 'Screen',
  ...box(100, 50, 390, 844),
  ...solid(1, 1, 1),
  layoutMode: 'VERTICAL',
  itemSpacing: 8,
  children: [
    {
      id: '1:2',
      type: 'FRAME',
      name: 'Follow',
      ...box(116, 66, 100, 40),
      // container/primary/default
      ...solid(0, 0x96 / 255, 0xfa / 255),
      children: [label],
    },
    {
      id: '1:5',
      type: 'INSTANCE',
      name: 'Field',
      componentId: '9:9',
      ...box(116, 120, 200, 40),
      children: [
        {
          id: 'I1:5;9:1',
          type: 'TEXT',
          name: 'value',
          characters: '検索',
          ...box(120, 124, 60, 22),
        },
      ],
    },
    {
      id: '1:6',
      type: 'RECTANGLE',
      name: 'photo',
      ...box(116, 170, 200, 100),
      fills: [{ type: 'IMAGE', imageRef: 'abc', scaleMode: 'FILL' }],
    },
    { ...label, id: '1:7', name: 'hidden', visible: false },
  ],
}
const components = { '9:9': { name: 'TextField' } }

test('describes a frame, for a reader and for a script', () => {
  const { markdown, spec } = describeFigma({
    document: screen,
    components,
    tokens: tokensFor('light'),
    assets: new Map([['abc', 'design/assets/abc.png']]),
  })
  // The reading instructions between the two are fixed text, not a function of the design.
  expect(markdown).toMatch(
    /^# Screen\n\nFrame: 390×844px\.\n\nThe frame's own styles: background-color: var\(--charcoal-color-background-default\); flex-direction: column; gap: var\(--charcoal-space-20\)\n/,
  )
  expect(markdown.slice(markdown.indexOf('\n- ') + 1)).toBe(
    [
      '- frame "Follow" 100×40 at (16, 16)',
      '  background-color: var(--charcoal-color-container-primary-default)',
      '  - text "label" 84×22 at (24, 28)',
      '    text: "フォローする"',
      '    color: var(--charcoal-color-text-on-primary-default)',
      '- instance "Field" 200×40 at (16, 70) — `TextField`',
      '  text: "検索"',
      '- rectangle "photo" 200×100 at (16, 120)',
      '  image: design/assets/abc.png; object-fit: cover',
      '',
    ].join('\n'),
  )

  // The same elements, as facts: one per line above, with the same boxes and styles.
  expect(spec.name).toBe('Screen')
  expect(spec.frame).toEqual({ width: 390, height: 844 })
  expect(
    spec.nodes.map(
      (n) =>
        `${n.parentId} > ${n.id} ${n.kind} "${n.name}" depth ${n.depth}` +
        ` ${n.width}×${n.height} at (${n.x}, ${n.y})` +
        `${n.text ? ` text ${JSON.stringify(n.text)}` : ''}` +
        `${n.styles.map((style) => ` | ${style}`).join('')}`,
    ),
  ).toEqual([
    '1:1 > 1:2 frame "Follow" depth 1 100×40 at (16, 16) | background-color: var(--charcoal-color-container-primary-default)',
    '1:2 > 1:4 text "label" depth 2 84×22 at (24, 28) text "フォローする" | color: var(--charcoal-color-text-on-primary-default)',
    '1:1 > 1:5 instance "Field" depth 1 200×40 at (16, 70)',
    '1:1 > 1:6 rectangle "photo" depth 1 200×100 at (16, 120)',
  ])
})

test('a part keeps the surface it sits on, and is measured from itself', () => {
  const tokens = tokensFor('light')
  const { markdown, spec } = describeFigma({
    document: screen,
    components,
    tokens,
    only: '1:2',
    ids: true,
  })
  expect(markdown).toMatch(/^# Follow\n\nFrame: 100×40px\./)
  expect(markdown).toContain('- text "label" [1:4] 84×22 at (8, 12)')
  expect(markdown).not.toContain('Field')
  expect(spec.nodes).toHaveLength(1)
  expect(spec.nodes[0]).toMatchObject({ depth: 1, x: 8, y: 12 })

  // The label alone is white on nothing; under its button it is white on primary.
  const onPrimary = 'var(--charcoal-color-text-on-primary-default)'
  const styles = (options: { document: FigmaNode; only?: string }) =>
    describeFigma({ ...options, tokens }).markdown
  expect(styles({ document: screen, only: '1:4' })).toContain(onPrimary)
  expect(styles({ document: label })).not.toContain(onPrimary)
})

test('opens the instance that was asked for, and gives a lone text its words', () => {
  const markdown = (only: string) =>
    describeFigma({ document: screen, components, only }).markdown
  expect(markdown('1:5')).toMatch(/^# Field — `TextField`\n/)
  expect(markdown('1:5')).toContain('- text "value" 60×22 at (4, 4)')
  expect(markdown('1:4')).toContain('\ntext: "フォローする"\n')
})

test('describes a part inside an instance when that part is what was asked for', () => {
  const field = screen.children?.[1]
  if (!field) throw new Error('fixture has no instance')
  const part: FigmaNode = {
    id: 'I1:5;9:2',
    type: 'FRAME',
    name: 'box',
    ...box(116, 120, 200, 40),
    children: field.children,
  }
  const document = { ...screen, children: [{ ...field, children: [part] }] }
  const { markdown, spec } = describeFigma({ document, only: 'I1:5;9:2' })
  expect(markdown).toContain('- text "value" 60×22 at (4, 4)')
  expect(spec.nodes.map((node) => node.name)).toEqual(['value'])
})

test('takes a node id as a link writes it', () => {
  expect(describeFigma({ document: screen, only: '1-2' }).spec.name).toBe(
    'Follow',
  )
})

test('a screen taken out of its file is described as it is on its own', () => {
  const section: FigmaNode = {
    id: '2:1',
    type: 'SECTION',
    name: 'Section',
    ...solid(0.2, 0.2, 0.2),
    children: [screen],
  }
  const document: FigmaNode = {
    id: '0:0',
    type: 'DOCUMENT',
    name: 'Document',
    children: [
      { id: '0:1', type: 'CANVAS', name: 'Page', children: [section] },
    ],
  }
  const tokens = tokensFor('light')
  expect(
    describeFigma({ document, components, tokens, only: '1:1' }).markdown,
  ).toBe(describeFigma({ document: screen, components, tokens }).markdown)
})

test('refuses a part the design does not show', () => {
  for (const only of ['404:1', '1:7']) {
    expect(() => describeFigma({ document: screen, only })).toThrow(
      `No visible node ${only}`,
    )
  }
})

test('lists the bitmaps to fetch, once each', () => {
  expect(imageRefs({ ...screen, children: [screen, screen] })).toEqual(['abc'])
})

test.each(['light', 'dark'] as const)(
  'every name it can write is a custom property the %s theme defines',
  (theme) => {
    const css = themeFile(`css/v2/${theme}.css`)
    const names = [...tokensFor(theme).byValue.values()].flat()
    expect(names.length).toBeGreaterThan(100)
    expect(names.filter(({ cssVar }) => !css.includes(`${cssVar}:`))).toEqual(
      [],
    )
  },
)
