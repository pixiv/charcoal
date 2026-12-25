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
   * Describe only the node with this id, as `110:8609` or a link's `110-8609`. What a label
   * is called depends on the surface under it, which may be an ancestor, so pass the tree
   * from the page down and name the part you want here.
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

/**
 * Figma writes `110-8609` in a URL and `110:8609` everywhere else, so a link's id and
 * an API's id have to agree on the conversion.
 */
export function nodeId(raw: string): string {
  return raw.replace('-', ':').trim()
}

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
  const wanted = only === undefined ? undefined : nodeId(only)
  const start =
    wanted === undefined ? 0 : all.findIndex((node) => node.raw.id === wanted)
  const root = all[start]
  if (!root) {
    throw new Error(`No visible node ${only ?? document.id} in this design.`)
  }
  const end = all.findIndex(
    (node, index) => index > start && node.depth <= root.depth,
  )
  const nodes = all.slice(start, end === -1 ? undefined : end)

  // Inside an instance the design shows how Figma composed the component, and the
  // library composes it differently: a TextField is a 22px label, a 4px gap and a
  // 40px field in the design, and one 40px element in the code. Describing those
  // parts invites an implementation that reproduces them and drifts from the design
  // with every one. The words are still wanted, so they move up onto the instance's
  // own line — collected first, because a node is written before its children walk.
  //
  // What was asked for is always opened, even an instance or a part inside one:
  // closing it would leave nothing to describe.
  //
  // `nodes` is in document order, so the outermost enclosing instance is whatever
  // the parent's was, or the parent itself. Asking each node to walk its own
  // ancestors instead costs a pass over the whole chain per node.
  const owners = new Map<Node, Node | undefined>()
  const wordsOf = new Map<Node, string[]>()
  const inside: Node[] = []
  for (const node of nodes) {
    const parent = node === root ? undefined : node.parent
    const owner = parent
      ? (owners.get(parent) ??
        (parent.kind === 'instance' && parent !== root ? parent : undefined))
      : undefined
    owners.set(node, owner)
    const words = node.raw.characters
    if (owner) {
      if (words) {
        wordsOf.set(owner, [...(wordsOf.get(owner) ?? []), words])
      }
      continue
    }
    wordsOf.set(node, words ? [words] : [])
    if (node !== root) {
      inside.push(node)
    }
  }

  /**
   * One node, as the header states the frame and as a line states an element: ranking
   * a node's materials is the expensive part, and the spec restates them.
   */
  const partOf = (node: Node) => {
    const words = wordsOf.get(node) ?? []
    return {
      node,
      as: node.component ? ` — \`${node.component}\`` : '',
      text: words.map((w) => JSON.stringify(w)).join(', '),
      image: node.image
        ? `image: ${assets.get(node.image.ref) ?? NO_ASSET}; object-fit: ${node.image.fit}`
        : undefined,
      materials: materialsOf(node, tokens),
    }
  }
  const frame = partOf(root)
  const elements = inside.map(partOf)
  // The frame is a box like any other: it has a ground color, a direction, a gap and
  // its own padding. Describing only its size loses the screen's own layout. It can
  // also be a photograph with the UI over it, which is the thing the screen is built on.
  const rootStyles = [...frame.materials, ...(frame.image ? [frame.image] : [])]

  const lines = [
    `# ${root.name}${frame.as}`,
    '',
    `Frame: ${Math.round(root.width)}×${Math.round(root.height)}px.`,
    // Labelled: an unlabelled declaration list under the size reads as a stray
    // fragment with nothing saying what it applies to. Measured against a scored
    // benchmark this did not by itself recover the frame's padding, which
    // implementations still drop — it is clearer, not a fix.
    ...(rootStyles.length > 0
      ? ['', `The frame's own styles: ${rootStyles.join('; ')}`]
      : []),
    ...(frame.text ? ['', `text: ${frame.text}`] : []),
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

  for (const { node, as, text, image, materials } of elements) {
    const indent = '  '.repeat(node.depth - root.depth - 1)
    const id = ids ? ` [${node.raw.id}]` : ''
    lines.push(
      `${indent}- ${node.kind} "${node.name}"${id} ${Math.round(node.width)}×${Math.round(node.height)}` +
        ` at (${Math.round(node.x - root.x)}, ${Math.round(node.y - root.y)})${as}`,
    )
    if (text) {
      lines.push(`${indent}  text: ${text}`)
    }
    if (materials.length > 0) {
      lines.push(`${indent}  ${materials.join('; ')}`)
    }
    if (image) {
      lines.push(`${indent}  ${image}`)
    }
  }

  // The same design, in the form a script can hold a render up against. Nothing here
  // is new — every box and every token below is already stated in the pack — but a
  // list of facts is not the same as being able to check your own work against them.
  const spec: Spec = {
    name: root.name,
    frame: {
      width: Math.round(root.width),
      height: Math.round(root.height),
    },
    nodes: elements.map(({ node, materials }) => ({
      id: node.raw.id,
      parentId: node.parent?.raw.id,
      name: node.name,
      kind: node.kind,
      depth: node.depth - root.depth,
      x: Math.round(node.x - root.x),
      y: Math.round(node.y - root.y),
      width: Math.round(node.width),
      height: Math.round(node.height),
      text: node.raw.characters,
      // What the design says this is made of, already resolved to the tokens the
      // system owns — so a check can ask whether the value reached the screen.
      styles: materials,
    })),
  }

  return { markdown: `${lines.join('\n')}\n`, spec }
}
