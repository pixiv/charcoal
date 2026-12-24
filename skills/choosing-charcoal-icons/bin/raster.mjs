/**
 * Just enough image handling for match-icon, in plain Node: decoding a PNG and filling the
 * paths of an icon SVG. Charcoal's icons are filled paths (with fill-rule) and a few
 * rects, so that is all that is drawn; strokes, masks and gradients are skipped.
 */
import { inflateSync } from 'node:zlib'

/**
 * Decodes an 8-bit, non-interlaced PNG to RGBA.
 *
 * @param {Buffer} buf
 * @returns {{ width: number, height: number, data: Uint8Array }}
 */
export function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) {
    throw new Error('not a PNG')
  }
  let width = 0
  let height = 0
  let depth = 0
  let type = 0
  let interlace = 0
  let palette
  let alphas
  const idat = []
  for (let at = 8; at < buf.length;) {
    const length = buf.readUInt32BE(at)
    const kind = buf.toString('latin1', at + 4, at + 8)
    const body = buf.subarray(at + 8, at + 8 + length)
    if (kind === 'IHDR') {
      width = body.readUInt32BE(0)
      height = body.readUInt32BE(4)
      depth = body[8]
      type = body[9]
      interlace = body[12]
    } else if (kind === 'PLTE') {
      palette = body
    } else if (kind === 'tRNS') {
      alphas = body
    } else if (kind === 'IDAT') {
      idat.push(body)
    } else if (kind === 'IEND') {
      break
    }
    at += 12 + length
  }
  if (depth !== 8 || interlace !== 0) {
    throw new Error('only 8-bit, non-interlaced PNGs are supported')
  }
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type]
  if (!channels) {
    throw new Error(`unsupported PNG colour type ${type}`)
  }
  const raw = inflateSync(Buffer.concat(idat))
  const stride = width * channels
  const rows = new Uint8Array(height * stride)
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)]
    const src = y * (stride + 1) + 1
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? rows[y * stride + x - channels] : 0
      const b = y > 0 ? rows[(y - 1) * stride + x] : 0
      const c =
        x >= channels && y > 0 ? rows[(y - 1) * stride + x - channels] : 0
      const v = raw[src + x]
      let out
      if (filter === 0) {
        out = v
      } else if (filter === 1) {
        out = v + a
      } else if (filter === 2) {
        out = v + b
      } else if (filter === 3) {
        out = v + ((a + b) >> 1)
      } else {
        const p = a + b - c
        const [pa, pb, pc] = [Math.abs(p - a), Math.abs(p - b), Math.abs(p - c)]
        out = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)
      }
      rows[y * stride + x] = out & 255
    }
  }
  const data = new Uint8Array(width * height * 4)
  for (let i = 0; i < width * height; i++) {
    const s = rows.subarray(i * channels, i * channels + channels)
    let rgba
    if (type === 0) {
      rgba = [s[0], s[0], s[0], 255]
    } else if (type === 2) {
      rgba = [s[0], s[1], s[2], 255]
    } else if (type === 3) {
      rgba = [
        palette[s[0] * 3],
        palette[s[0] * 3 + 1],
        palette[s[0] * 3 + 2],
        alphas?.[s[0]] ?? 255,
      ]
    } else if (type === 4) {
      rgba = [s[0], s[0], s[0], s[1]]
    } else {
      rgba = [s[0], s[1], s[2], s[3]]
    }
    data.set(rgba, i * 4)
  }
  return { width, height, data }
}

/** Splits path data into commands with their numbers; arc flags may be written unspaced. */
function parsePath(d) {
  const out = []
  const re =
    /([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g
  const tokens = []
  for (const m of d.matchAll(re)) {
    tokens.push(m[1] ?? m[2])
  }
  let i = 0
  let cmd
  const arity = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) {
      cmd = tokens[i++]
    }
    const n = arity[cmd.toUpperCase()]
    if (n === 0) {
      out.push([cmd])
      continue
    }
    const args = []
    while (
      args.length < n &&
      i < tokens.length &&
      !/[A-Za-z]/.test(tokens[i])
    ) {
      const t = tokens[i]
      // Arc flags are single digits and may run into the next number ("0 101.06").
      if (
        cmd.toUpperCase() === 'A' &&
        (args.length === 3 || args.length === 4) &&
        t.length > 1 &&
        /^[01]/.test(t)
      ) {
        args.push(Number(t[0]))
        tokens[i] = t.slice(1)
        continue
      }
      args.push(Number(t))
      i++
    }
    if (args.length < n) {
      break
    }
    out.push([cmd, ...args])
    // Extra coordinate pairs after a moveto are linetos.
    if (cmd === 'M') {
      cmd = 'L'
    } else if (cmd === 'm') {
      cmd = 'l'
    }
  }
  return out
}

/** Flattens path data into closed polygons, in user units. */
function flatten(d) {
  const polys = []
  let poly = []
  let [x, y, sx, sy] = [0, 0, 0, 0]
  let [cx, cy] = [0, 0] // last control point, for S/T
  let prev = ''
  const close = () => {
    if (poly.length > 2) {
      polys.push(poly)
    }
    poly = []
  }
  const cubic = (x1, y1, x2, y2, x3, y3) => {
    for (let k = 1; k <= 12; k++) {
      const t = k / 12
      const u = 1 - t
      poly.push([
        u * u * u * x +
          3 * u * u * t * x1 +
          3 * u * t * t * x2 +
          t * t * t * x3,
        u * u * u * y +
          3 * u * u * t * y1 +
          3 * u * t * t * y2 +
          t * t * t * y3,
      ])
    }
  }
  const arc = (rx, ry, phi, large, sweep, x2, y2) => {
    // Endpoint to centre parameterisation (SVG implementation notes, F.6.5).
    if (rx === 0 || ry === 0) {
      return poly.push([x2, y2])
    }
    rx = Math.abs(rx)
    ry = Math.abs(ry)
    const r = (phi * Math.PI) / 180
    const [cos, sin] = [Math.cos(r), Math.sin(r)]
    const dx = (x - x2) / 2
    const dy = (y - y2) / 2
    const x1p = cos * dx + sin * dy
    const y1p = -sin * dx + cos * dy
    const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry)
    if (lambda > 1) {
      rx *= Math.sqrt(lambda)
      ry *= Math.sqrt(lambda)
    }
    const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p
    const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p
    const coef = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den))
    const cxp = (coef * rx * y1p) / ry
    const cyp = (-coef * ry * x1p) / rx
    const ccx = cos * cxp - sin * cyp + (x + x2) / 2
    const ccy = sin * cxp + cos * cyp + (y + y2) / 2
    const angle = (ux, uy, vx, vy) =>
      Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)
    const t1 = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry)
    let dt = angle(
      (x1p - cxp) / rx,
      (y1p - cyp) / ry,
      (-x1p - cxp) / rx,
      (-y1p - cyp) / ry,
    )
    if (!sweep && dt > 0) {
      dt -= 2 * Math.PI
    }
    if (sweep && dt < 0) {
      dt += 2 * Math.PI
    }
    const steps = Math.max(4, Math.ceil(Math.abs(dt) / (Math.PI / 16)))
    for (let k = 1; k <= steps; k++) {
      const t = t1 + (dt * k) / steps
      const [ex, ey] = [rx * Math.cos(t), ry * Math.sin(t)]
      poly.push([cos * ex - sin * ey + ccx, sin * ex + cos * ey + ccy])
    }
  }
  for (const [cmd, ...a] of parsePath(d)) {
    const rel = cmd === cmd.toLowerCase() && cmd !== 'z'
    const C = cmd.toUpperCase()
    const ox = rel ? x : 0
    const oy = rel ? y : 0
    if (C === 'M') {
      close()
      ;[x, y] = [a[0] + ox, a[1] + oy]
      ;[sx, sy] = [x, y]
      poly.push([x, y])
    } else if (C === 'L') {
      ;[x, y] = [a[0] + ox, a[1] + oy]
      poly.push([x, y])
    } else if (C === 'H') {
      x = a[0] + ox
      poly.push([x, y])
    } else if (C === 'V') {
      y = a[0] + oy
      poly.push([x, y])
    } else if (C === 'C' || C === 'S') {
      let x1, y1, x2, y2, x3, y3
      if (C === 'C') {
        ;[x1, y1, x2, y2, x3, y3] = [
          a[0] + ox,
          a[1] + oy,
          a[2] + ox,
          a[3] + oy,
          a[4] + ox,
          a[5] + oy,
        ]
      } else {
        ;[x1, y1] = /[CcSs]/.test(prev) ? [2 * x - cx, 2 * y - cy] : [x, y]
        ;[x2, y2, x3, y3] = [a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy]
      }
      cubic(x1, y1, x2, y2, x3, y3)
      ;[cx, cy, x, y] = [x2, y2, x3, y3]
    } else if (C === 'Q' || C === 'T') {
      let qx, qy, x3, y3
      if (C === 'Q') {
        ;[qx, qy, x3, y3] = [a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy]
      } else {
        ;[qx, qy] = /[QqTt]/.test(prev) ? [2 * x - cx, 2 * y - cy] : [x, y]
        ;[x3, y3] = [a[0] + ox, a[1] + oy]
      }
      cubic(
        x + (2 / 3) * (qx - x),
        y + (2 / 3) * (qy - y),
        x3 + (2 / 3) * (qx - x3),
        y3 + (2 / 3) * (qy - y3),
        x3,
        y3,
      )
      ;[cx, cy, x, y] = [qx, qy, x3, y3]
    } else if (C === 'A') {
      arc(a[0], a[1], a[2], a[3], a[4], a[5] + ox, a[6] + oy)
      ;[x, y] = [a[5] + ox, a[6] + oy]
    } else if (C === 'Z') {
      close()
      ;[x, y] = [sx, sy]
    }
    prev = cmd
  }
  close()
  return polys
}

const attr = (tag, name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]

/**
 * Parses an icon SVG into shapes to fill: polygons in viewBox units with their rule.
 *
 * @param {string} svg
 */
export function parseSvg(svg) {
  const head = /<svg\b[^>]*>/.exec(svg)?.[0] ?? ''
  const vb = (
    attr(head, 'viewBox') ??
    `0 0 ${attr(head, 'width') ?? 24} ${attr(head, 'height') ?? 24}`
  )
    .split(/[\s,]+/)
    .map(Number)
  const shapes = []
  const body = svg
    .replace(/<defs>[\s\S]*?<\/defs>/g, '')
    .replace(/<mask[\s\S]*?<\/mask>/g, '')
  for (const [tag] of body.matchAll(/<(path|rect)\b[^>]*>/g)) {
    const fill = attr(tag, 'fill')
    if (fill === 'none') {
      continue
    }
    if (tag.startsWith('<path')) {
      shapes.push({
        polys: flatten(attr(tag, 'd') ?? ''),
        evenodd: attr(tag, 'fill-rule') === 'evenodd',
      })
    } else {
      const [rx, ry, w, h] = ['x', 'y', 'width', 'height'].map((k) =>
        Number(attr(tag, k) ?? 0),
      )
      shapes.push({
        polys: [
          [
            [rx, ry],
            [rx + w, ry],
            [rx + w, ry + h],
            [rx, ry + h],
          ],
        ],
        evenodd: false,
      })
    }
  }
  return { vb, shapes }
}

/**
 * Coverage (0–255) of an icon drawn at n×n pixels, 4×4 samples a pixel.
 *
 * @param {{ vb: number[], shapes: { polys: number[][][], evenodd: boolean }[] }} icon
 * @param {number} n
 */
export function rasterize(icon, n) {
  const ss = 4
  const cover = new Uint16Array(n * n)
  const [vx, vy, vw, vh] = icon.vb
  const [kx, ky] = [n / vw, n / vh]
  for (const shape of icon.shapes) {
    const edges = []
    for (const poly of shape.polys) {
      for (let i = 0; i < poly.length; i++) {
        const [x0, y0] = poly[i]
        const [x1, y1] = poly[(i + 1) % poly.length]
        if (y0 === y1) {
          continue
        }
        edges.push([
          (x0 - vx) * kx,
          (y0 - vy) * ky,
          (x1 - vx) * kx,
          (y1 - vy) * ky,
        ])
      }
    }
    const inside = new Uint8Array(n * n * ss * ss)
    for (let row = 0; row < n * ss; row++) {
      const sy = (row + 0.5) / ss
      const hits = []
      for (const [x0, y0, x1, y1] of edges) {
        if (sy < y0 === sy < y1) {
          continue
        }
        hits.push([x0 + ((sy - y0) * (x1 - x0)) / (y1 - y0), y1 > y0 ? 1 : -1])
      }
      hits.sort((a, b) => a[0] - b[0])
      let wind = 0
      for (let h = 0; h < hits.length - 1; h++) {
        wind += hits[h][1]
        const filled = shape.evenodd ? (h + 1) % 2 === 1 : wind !== 0
        if (!filled) {
          continue
        }
        const from = Math.max(0, Math.ceil(hits[h][0] * ss - 0.5))
        const to = Math.min(n * ss - 1, Math.floor(hits[h + 1][0] * ss - 0.5))
        for (let col = from; col <= to; col++) {
          inside[row * n * ss + col] = 1
        }
      }
    }
    for (let row = 0; row < n * ss; row++) {
      for (let col = 0; col < n * ss; col++) {
        if (inside[row * n * ss + col]) {
          cover[Math.floor(row / ss) * n + Math.floor(col / ss)]++
        }
      }
    }
  }
  return Uint8Array.from(cover, (c) =>
    Math.min(255, Math.round((c * 255) / (ss * ss))),
  )
}
