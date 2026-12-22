import {
  flatten,
  materialsOf,
  type Components,
  type FigmaNode,
  type Node,
} from './nodes'
import type { Tokens } from './tokens'

export interface DescribeFigmaOptions {
  /** The node to describe, with its whole subtree. */
  document: FigmaNode
  /**
   * Describe only the node with this id. What a label is called depends on the surface
   * under it, which may be an ancestor, so pass the tree from the page down and name the
   * part you want here.
   */
  only?: string
  /** Write each node's id after its name, for a reader that can ask for one by id. */
  ids?: boolean
  /** Component names by id, so an instance can be named as its component. */
  components?: Components
  /** From `indexTokens`. Without it every value is written literally. */
  tokens?: Tokens
  /** Where each image ended up, by its `imageRef`, to be written beside the box it fills. */
  assets?: ReadonlyMap<string, string>
}

export interface SpecNode {
  id: string
  parentId?: string
  name: string
  kind: string
  depth: number
  x: number
  y: number
  width: number
  height: number
  text?: string
  styles: string[]
}

/** What `implement-figma-design`'s checker holds a render up against. */
export interface Spec {
  name: string
  frame: { width: number; height: number }
  nodes: SpecNode[]
}

export interface Description {
  markdown: string
  spec: Spec
}

const NO_ASSET = '(not downloaded)'

const round = Math.round

/** The bitmaps a design paints, by `imageRef`, in document order. */
export function imageRefs(document: FigmaNode): string[] {
  return [
    ...new Set(
      flatten(document, {}).flatMap((node) =>
        node.image ? [node.image.ref] : [],
      ),
    ),
  ]
}

/**
 * A Figma node as the structure to build and what it is made of: once as text for a
 * reader, once as facts for a script. Both come from one pass, so they cannot disagree.
 */
export function describeFigma({
  document,
  only,
  ids = false,
  components = {},
  tokens = { byValue: new Map() },
  assets = new Map(),
}: DescribeFigmaOptions): Description {
  const all = flatten(document, components)
  const start =
    only === undefined ? 0 : all.findIndex((node) => node.id === only)
  const root = all[start]
  if (!root) {
    throw new Error(`No visible node ${only ?? document.id} in this design.`)
  }
  const end = all.findIndex(
    (node, index) => index > start && node.depth <= root.depth,
  )
  const nodes = all.slice(start, end === -1 ? undefined : end)

  // The frame is a box like any other: it has a ground color, a direction, a gap and
  // its own padding. Describing only its size loses the screen's own layout.
  const rootMaterials = materialsOf(root, tokens)
  // A frame can be a photograph with the UI over it. The bitmap is downloaded either
  // way, so leaving it out of the header loses the thing the screen is built on.
  const rootImage = root.image
  if (rootImage) {
    const file = assets.get(rootImage.ref) ?? NO_ASSET
    rootMaterials.push(`image: ${file}; object-fit: ${rootImage.fit}`)
  }

  const lines = [
    `# ${root.name}`,
    '',
    `Frame: ${round(root.width)}×${round(root.height)}px.`,
    // Labelled: an unlabelled declaration list under the size reads as a stray
    // fragment with nothing saying what it applies to. Measured against a scored
    // benchmark this did not by itself recover the frame's padding, which
    // implementations still drop — it is clearer, not a fix.
    ...(rootMaterials.length > 0
      ? ['', `The frame's own styles: ${rootMaterials.join('; ')}`]
      : []),
    ...(root.raw.characters
      ? ['', `text: ${JSON.stringify(root.raw.characters)}`]
      : []),
    '',
    'One line per element: the box it occupies, then what it is made of. A value given as',
    '`var(--…)` has a design token and should be written as that token; a bare value with',
    "no comment after it has none. Widths and heights are the design's geometry — no token",
    'owns those.',
    '',
    'A literal followed by `/* a | b */` means the system has several names for that',
    'value and the design does not say which: pick the one whose meaning fits the',
    'element, and write it as the token.',
    '',
    "The nesting is the structure to build. Position children with their parent's `gap` and",
    '`padding`, not with offsets on the children.',
    '',
    'Where an element has words, they are given as `text:` — use them verbatim. A node name',
    'is its Figma layer, which is often a label rather than what it says.',
    '',
  ]

  // Inside an instance the design shows how Figma composed the component, and the
  // library composes it differently: a TextField is a 22px label, a 4px gap and a
  // 40px field in the design, and one 40px element in the code. Describing those
  // parts invites an implementation that reproduces them and drifts from the design
  // with every one. The words are still wanted, so they move up onto the instance's
  // own line — collected first, because a node is written before its children walk.
  //
  // An instance that is itself what was asked for is opened: closing it would leave
  // nothing to describe.
  //
  // `nodes` is in document order, so the outermost enclosing instance is whatever
  // the parent's was, or the parent itself. Asking each node to walk its own
  // ancestors instead costs a pass over the whole chain per node.
  const owners = new Map<Node, Node | undefined>()
  const described: Node[] = []
  for (const node of nodes) {
    const parent = node.parent
    const owner = parent
      ? (owners.get(parent) ??
        (parent.kind === 'instance' && parent !== root ? parent : undefined))
      : undefined
    owners.set(node, owner)
    if (owner) {
      if (node.raw.characters) {
        ;(owner.words ??= []).push(node.raw.characters)
      }
      continue
    }
    // Everything not inside an instance, and not the frame itself, is described —
    // once, so the markdown and the spec can never disagree about the node set.
    if (node !== root) {
      described.push(node)
    }
  }

  /** Ranking a node's materials is the expensive part; the spec restates them. */
  const materialsFor = new Map(
    described.map((node) => [node, materialsOf(node, tokens)]),
  )

  for (const node of described) {
    const indent = '  '.repeat(node.depth - root.depth - 1)
    const as = node.component ? ` — \`${node.component}\`` : ''
    const id = ids ? ` [${node.id}]` : ''
    lines.push(
      `${indent}- ${node.kind} "${node.name}"${id} ${round(node.width)}×${round(node.height)}` +
        ` at (${round(node.x - root.x)}, ${round(node.y - root.y)})${as}`,
    )
    const words = node.raw.characters
      ? [node.raw.characters, ...(node.words ?? [])]
      : (node.words ?? [])
    if (words.length > 0) {
      lines.push(
        `${indent}  text: ${words.map((w) => JSON.stringify(w)).join(', ')}`,
      )
    }
    const materials = materialsFor.get(node) ?? []
    if (materials.length > 0) {
      lines.push(`${indent}  ${materials.join('; ')}`)
    }
    if (node.image) {
      const file = assets.get(node.image.ref) ?? NO_ASSET
      lines.push(`${indent}  image: ${file}; object-fit: ${node.image.fit}`)
    }
  }

  // The same design, in the form a script can hold a render up against. Nothing here
  // is new — every box and every token below is already stated in the pack — but a
  // list of facts is not the same as being able to check your own work against them.
  const spec: Spec = {
    name: root.name,
    frame: {
      width: round(root.width),
      height: round(root.height),
    },
    nodes: described.map((node) => ({
      id: node.id,
      parentId: node.parentId,
      name: node.name,
      kind: node.kind,
      depth: node.depth - root.depth,
      x: round(node.x - root.x),
      y: round(node.y - root.y),
      width: round(node.width),
      height: round(node.height),
      text: node.raw.characters ?? undefined,
      // What the design says this is made of, already resolved to the tokens the
      // system owns — so a check can ask whether the value reached the screen.
      styles: materialsFor.get(node) ?? [],
    })),
  }

  return { markdown: `${lines.join('\n')}\n`, spec }
}
