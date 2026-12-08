#!/usr/bin/env node
/**
 * Ranks Charcoal icons by how closely their glyph matches one icon in a design image.
 *
 * usage: node match-icon.mjs <design.png> <x,y,w,h[@render]>... [--size 24] [--top 5] [--show]
 *   x,y,w,h   the box around one icon in the image, in image pixels: the icon instance
 *             from design-spec.md, or the frame around it (an icon button's frame is
 *             fine: the glyph is found inside it). Several boxes may be given.
 *   @render   the size the icon is drawn at, when the design scales it (an instance
 *             44×44 drawing a 24px icon: 618,282,44,44@44). Without it, each candidate
 *             is scaled to the extent of the glyph found in the box.
 *   --size    the icon set to compare with (16, 20 or 24).
 *
 * Every Icons 2.0 (`regular`, `solid`) and Icons 1.0 SVG of that size installed in the
 * project is drawn and compared with the glyph in the box by the overlap of their inked
 * pixels, so outline against fill and stroke weight count, not only the outer shape.
 * Plain Node, no dependencies: the PNG is decoded and the SVG paths filled in raster.mjs.
 */
import { appendFile, readFile, readdir } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const { decodePng, parseSvg, rasterize } = await import(
  join(here, 'raster.mjs')
)
// The key ranked first for each box is recorded for the plugin's hook, which sends back a
// written key that disagrees with it. Absent beside a standalone copy of the script.
const { rankedFile } = await import(join(here, 'icons-hook.mjs')).catch(
  () => ({}),
)

const [image, ...args] = process.argv.slice(2)
const boxArgs = args.filter((a) => /^\d+,\d+,\d+,\d+(@\d+)?$/.test(a))
const rest = args.filter((a) => !boxArgs.includes(a))
const flag = (name, fallback) => {
  const i = rest.indexOf(`--${name}`)
  return i >= 0 ? Number(rest[i + 1]) : fallback
}
if (!image || boxArgs.length === 0) {
  console.error(
    'usage: node match-icon.mjs <design.png> <x,y,w,h[@render]>... [--size 24] [--top 5] [--show]',
  )
  process.exit(2)
}
// A rendered design can draw a glyph a few pixels outside its instance's box, so the
// box is widened; shapes that are not the icon's are left out below.
const pad = 6
const size = flag('size', 24)
const top = flag('top', 5)
const boxes = boxArgs.map((arg) => {
  const [rect, at] = arg.split('@')
  const [bx, by, bw, bh] = rect.split(',').map(Number)
  return {
    arg,
    render: at ? Number(at) : undefined,
    bound: (at ? Number(at) : Math.max(bw, bh)) + 1,
    box: {
      x: Math.max(0, bx - pad),
      y: Math.max(0, by - pad),
      w: bw + 2 * pad,
      h: bh + 2 * pad,
    },
  }
})
const cwd = process.cwd()
const files = join(cwd, 'node_modules/@charcoal-ui/icon-files')

const sets = [
  {
    dir: join(files, 'v2/svg', String(size), 'regular'),
    key: (n) => `${size}/regular/${n}`,
  },
  {
    dir: join(files, 'v2/svg', String(size), 'solid'),
    key: (n) => `${size}/solid/${n}`,
  },
  { dir: join(files, 'svg', String(size)), key: (n) => `${size}/${n}` },
]
const candidates = []
for (const set of sets) {
  for (const file of await readdir(set.dir).catch(() => [])) {
    if (!file.endsWith('.svg')) {
      continue
    }
    candidates.push({
      key: set.key(file.slice(0, -4)),
      icon: parseSvg(await readFile(join(set.dir, file), 'utf8')),
    })
  }
}
if (candidates.length === 0) {
  console.error(`No ${size}px icons under ${files}`)
  process.exit(1)
}

const design = decodePng(await readFile(resolve(image)))
for (const { arg, render, bound, box } of boxes) {
  console.log(`== ${arg}`)
  const { glyph, ranked } = analyse({ box, base: size, render, bound })
  // Below this no top key was the icon of its box, in past screens (a menu read as a rabbit).
  const sure = ranked[0]?.score >= 0.78
  if (ranked[0] && !sure) {
    console.log(
      '(no confident match: check the box, or the icon may not be in Charcoal; do not use this ranking as the comparison)',
    )
  }
  if (rankedFile && sure) {
    await appendFile(
      rankedFile(cwd),
      `${arg}\t${ranked[0].key}\t${(ranked[0].score - (ranked[1]?.score ?? 0)).toFixed(3)}\n`,
    ).catch(() => undefined)
  }
  if (rest.includes('--show')) {
    // The glyph as it was read from the design, to check the box caught the right shape.
    const cells = glyph.map((p) => p.split(',').map(Number))
    const [x0, y0] = [
      Math.min(...cells.map((c) => c[0])),
      Math.min(...cells.map((c) => c[1])),
    ]
    const [x1, y1] = [
      Math.max(...cells.map((c) => c[0])),
      Math.max(...cells.map((c) => c[1])),
    ]
    for (let j = y0; j <= y1; j++) {
      let row = ''
      for (let i = x0; i <= x1; i++) {
        row += glyph.includes(`${i},${j}`) ? '#' : '.'
      }
      console.log(row)
    }
  }
  for (const { key, score } of ranked.slice(0, top)) {
    console.log(`${score.toFixed(3)}  ${key}`)
  }
}

/** Finds the glyph in one box of the design and ranks every candidate against it. */
function analyse({ box, base, render, bound }) {
  // The box, composited over white; outside the image counts as white.
  const px = new Uint8Array(box.w * box.h * 4).fill(255)
  for (let j = 0; j < box.h; j++) {
    for (let i = 0; i < box.w; i++) {
      const [sx, sy] = [box.x + i, box.y + j]
      if (sx >= design.width || sy >= design.height) {
        continue
      }
      const o = (sy * design.width + sx) * 4
      const a = design.data[o + 3] / 255
      for (let k = 0; k < 3; k++) {
        px[(j * box.w + i) * 4 + k] = Math.round(
          design.data[o + k] * a + 255 * (1 - a),
        )
      }
    }
  }
  // The background is the commonest colour in an icon-sized window at the centre:
  // there an icon button's circle or fill outweighs the page around it.
  const counts = new Map()
  // The window is the box as given (without the padding), so a large filled glyph
  // does not outweigh the button or page behind it.
  for (let j = pad; j < box.h - pad; j++) {
    for (let i = pad; i < box.w - pad; i++) {
      const o = (j * box.w + i) * 4
      const k = (px[o] << 16) | (px[o + 1] << 8) | px[o + 2]
      counts.set(k, (counts.get(k) ?? 0) + 1)
    }
  }
  const bg = [...counts].sort((a, b) => b[1] - a[1])[0][0]
  const [br, bgG, bb] = [bg >> 16, (bg >> 8) & 255, bg & 255]
  const ink = (w, h, data, test) => {
    const cells = []
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        if (test(data, (j * w + i) * 4)) {
          cells.push([i, j])
        }
      }
    }
    return cells
  }
  // Ink is a pixel past halfway from the background to the strongest colour in the
  // box, the same 50% coverage a candidate's alpha is cut at, so anti-aliased edges
  // do not thicken the design's strokes.
  const dist = (d, o) =>
    Math.abs(d[o] - br) + Math.abs(d[o + 1] - bgG) + Math.abs(d[o + 2] - bb)
  let strongest = 0
  for (let o = 0; o < px.length; o += 4) {
    strongest = Math.max(strongest, dist(px, o))
  }
  const designInk = ink(
    box.w,
    box.h,
    px,
    (d, o) => dist(d, o) > Math.max(60, strongest / 2),
  )
  // Align by the centre of the inked area, so the box need not be exact.
  const centred = (cells) => {
    if (cells.length === 0) {
      return new Set()
    }
    const xs = cells.map((c) => c[0])
    const ys = cells.map((c) => c[1])
    const cx = Math.round((Math.min(...xs) + Math.max(...xs)) / 2)
    const cy = Math.round((Math.min(...ys) + Math.max(...ys)) / 2)
    return new Set(cells.map(([i, j]) => `${i - cx},${j - cy}`))
  }
  // The glyph is the largest connected inked shape no bigger than the icon, with
  // whatever ink lies inside its bounds: a badge or a button's fill beside it is not.
  const key = (i, j) => j * box.w + i
  const chroma = (o) =>
    Math.max(px[o], px[o + 1], px[o + 2]) -
    Math.min(px[o], px[o + 1], px[o + 2])
  const inked = new Set(designInk.map(([i, j]) => key(i, j)))
  const seen = new Set()
  let best
  const parts = []
  for (const [i0, j0] of designInk) {
    if (seen.has(key(i0, j0))) {
      continue
    }
    const stack = [[i0, j0]]
    const cells = []
    seen.add(key(i0, j0))
    while (stack.length) {
      const [i, j] = stack.pop()
      cells.push([i, j])
      for (let di = -1; di <= 1; di++) {
        for (let dj = -1; dj <= 1; dj++) {
          const [a, b] = [i + di, j + dj]
          if (
            a < 0 ||
            b < 0 ||
            a >= box.w ||
            b >= box.h ||
            seen.has(key(a, b)) ||
            !inked.has(key(a, b))
          ) {
            continue
          }
          // A coloured badge touching a grey glyph is a separate shape. Chroma, not
          // brightness, tells them apart: anti-aliased edges are lighter, not coloured.
          if (Math.abs(chroma(key(i, j) * 4) - chroma(key(a, b) * 4)) > 80) {
            continue
          }
          seen.add(key(a, b))
          stack.push([a, b])
        }
      }
    }
    const xs = cells.map((c) => c[0])
    const ys = cells.map((c) => c[1])
    // The colour of a shape is that of its strongest pixel, past any anti-aliasing.
    let colour = cells[0]
    for (const c of cells) {
      if (dist(px, key(...c) * 4) > dist(px, key(...colour) * 4)) {
        colour = c
      }
    }
    const o = key(...colour) * 4
    const b = {
      x0: Math.min(...xs),
      x1: Math.max(...xs),
      y0: Math.min(...ys),
      y1: Math.max(...ys),
      rgb: [px[o], px[o + 1], px[o + 2]],
    }
    const area = (b.x1 - b.x0 + 1) * (b.y1 - b.y0 + 1)
    if (b.x1 - b.x0 >= bound || b.y1 - b.y0 >= bound) {
      continue
    }
    // A shape cut by the edge of the widened box is the surroundings (a page corner
    // outside a rounded logo, a card edge), not the icon.
    b.edge =
      b.x0 === 0 || b.y0 === 0 || b.x1 === box.w - 1 || b.y1 === box.h - 1
    parts.push(b)
    b.area = area
    if (!b.edge && (!best || area > best.area)) {
      best = b
    }
  }
  // Other shapes of the same icon (an arrow over a tray, a bar under an arrow) are
  // added largest first while the whole still fits the icon's size; a badge or a
  // neighbour that would make it larger is left out.
  let glyph = designInk
  if (best) {
    const u = { ...best }
    const kept = [best]
    for (const b of parts
      .filter((p) => p !== best)
      .sort((p, q) => q.area - p.area)) {
      const n = {
        x0: Math.min(u.x0, b.x0),
        x1: Math.max(u.x1, b.x1),
        y0: Math.min(u.y0, b.y0),
        y1: Math.max(u.y1, b.y1),
      }
      if (n.x1 - n.x0 >= bound || n.y1 - n.y0 >= bound) {
        continue
      }
      // Only a shape close to the glyph so far: a corner of the dialog or a card
      // edge elsewhere in the box is not part of the icon.
      // A monochrome icon is one colour; a badge or a logo's backdrop is another.
      if (b.edge) {
        continue
      }
      const c = (rgb) => Math.max(...rgb) - Math.min(...rgb)
      if (Math.abs(c(b.rgb) - c(best.rgb)) > 80) {
        continue
      }
      const gap = Math.max(b.x0 - u.x1, u.x0 - b.x1, b.y0 - u.y1, u.y0 - b.y1)
      if (
        gap > Math.max(3, 0.4 * Math.max(u.x1 - u.x0, u.y1 - u.y0), 0.3 * bound)
      ) {
        continue
      }
      Object.assign(u, n)
      kept.push(b)
    }
    glyph = designInk.filter(([i, j]) =>
      kept.some((b) => i >= b.x0 && i <= b.x1 && j >= b.y0 && j <= b.y1),
    )
  }
  const target = centred(glyph)
  const glyphExtent = glyph.length
    ? Math.max(
        Math.max(...glyph.map((c) => c[0])) -
          Math.min(...glyph.map((c) => c[0])),
        Math.max(...glyph.map((c) => c[1])) -
          Math.min(...glyph.map((c) => c[1])),
      ) + 1
    : base
  // Overlap within one pixel either way: a half-pixel shift does not count, while a
  // thicker stroke or a fill does.
  const near = (set, p) => {
    const [i, j] = p.split(',').map(Number)
    for (let di = -1; di <= 1; di++) {
      for (let dj = -1; dj <= 1; dj++) {
        if (set.has(`${i + di},${j + dj}`)) {
          return true
        }
      }
    }
    return false
  }
  const out = []
  for (const c of candidates) {
    const draw = (n) => {
      const alpha = rasterize(c.icon, n)
      const cells = []
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          if (alpha[j * n + i] > 127) {
            cells.push([i, j])
          }
        }
      }
      return cells
    }
    const first = draw(render ?? base)
    if (first.length === 0 || target.size === 0) {
      continue
    }
    const tries = [first]
    if (render === undefined) {
      // Drawn at the size that gives the glyph's extent (and a pixel either side): an
      // icon set at 20px or 44px compares like one at 24px.
      const extent = (cs) =>
        Math.max(
          Math.max(...cs.map((c) => c[0])) - Math.min(...cs.map((c) => c[0])),
          Math.max(...cs.map((c) => c[1])) - Math.min(...cs.map((c) => c[1])),
        ) + 1
      const n = Math.round((base * glyphExtent) / extent(first))
      if (n > base * 0.6 && n < base * 2.5 && n !== base) {
        for (const m of [n - 1, n, n + 1]) {
          tries.push(draw(m))
        }
      }
    }
    let bestScore = 0
    for (const cells of tries) {
      bestScore = Math.max(bestScore, score(centred(cells)))
    }
    out.push({ key: c.key, score: bestScore })
  }
  return { glyph: [...target], ranked: out.sort((a, b) => b.score - a.score) }
  function score(mine) {
    if (mine.size === 0) {
      return 0
    }
    let a = 0
    for (const p of target) {
      if (near(mine, p)) {
        a++
      }
    }
    let b = 0
    for (const p of mine) {
      if (near(target, p)) {
        b++
      }
    }
    const [recall, precision] = [a / target.size, b / mine.size]
    const near1 =
      recall + precision ? (2 * recall * precision) / (recall + precision) : 0
    // Exact overlap breaks ties the one-pixel tolerance leaves, such as stroke weight.
    let both = 0
    for (const p of mine) {
      if (target.has(p)) {
        both++
      }
    }
    const exact = both / (mine.size + target.size - both)
    return (near1 + exact) / 2
  }
}
