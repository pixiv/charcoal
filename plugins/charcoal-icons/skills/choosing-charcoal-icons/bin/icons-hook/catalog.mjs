/** Icon keys and hand-drawn stand-ins in code, read against the project's installed icons. */
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { ICON_FILES, isBareVariant, KEY_IN_CODE } from './patterns.mjs'

/**
 * Each icon key in the code, once, as a reason line: an Icons 1.0 key gets its Icons 2.0
 * `regular` namesake beside it where the project has one.
 *
 * @param {string} code
 * @param {string} cwd
 */
export async function iconKeys(code, cwd) {
  const lines = new Map()
  const listings = new Map()
  for (const [, key] of code.matchAll(KEY_IN_CODE)) {
    if (lines.has(key) || isBareVariant(key)) {
      continue
    }
    const v1 = /^(\d+)\/([A-Z][A-Za-z0-9]*)$/.exec(key)
    let line = `\`${key}\``
    if (v1) {
      const dir = join(cwd, ICON_FILES, 'v2/svg', v1[1], 'regular')
      if (!listings.has(dir)) {
        listings.set(dir, await readdir(dir).catch(() => []))
      }
      const file = listings
        .get(dir)
        .find(
          (entry) =>
            entry.replace(/\.svg$/, '').replaceAll('.', '') ===
            v1[2].toLowerCase(),
        )
      if (file) {
        line += ` → \`${v1[1]}/regular/${file.replace(/\.svg$/, '')}\``
      }
    }
    lines.set(key, line)
  }
  return [...lines.values()]
}

/**
 * Elements that stand in for an icon by hand, named after an Icons 2.0 `regular` icon the
 * project has: an empty element (drawn with CSS) or one holding a single symbol character,
 * whose class is that icon's name. As `` `heart` → `24/regular/heart` `` lines.
 *
 * @param {string} code
 * @param {string} cwd
 */
export async function standInIcons(code, cwd) {
  const names = new Set(
    (
      await readdir(join(cwd, ICON_FILES, 'v2/svg/24/regular')).catch(() => [])
    ).map((f) => f.replace(/\.svg$/, '')),
  )
  const lines = new Set()
  const empty =
    /<([a-z]+)\b[^>]*\bclass(?:Name)?=["'{`]+([^"'}`]+)["'}`]+[^>]*?(?:\/>|>\s*(?:[^\x00-\x7f\s]\s*)?<\/\1>)/gu
  for (const [, , classes] of code.matchAll(empty)) {
    for (const token of classes.split(/\s+/)) {
      const name = token.toLowerCase().replace(/^icon[-_]?|[-_]?icon$/g, '')
      if (names.has(name)) {
        lines.add(`\`${token}\` → \`24/regular/${name}\``)
      }
    }
  }
  // An inline <svg> keeps the name of what it draws in its component's name or in the
  // strings that component switches on. Only components that return an <svg> are read.
  const starts = [...code.matchAll(/\b(?:function|const|let)\s+([A-Z]\w*)/g)]
  const bodyOf = (i) =>
    code.slice(starts[i].index, starts[i + 1]?.index ?? code.length)
  // A shared wrapper that returns the <svg> (`<Svg>{children}</Svg>`) counts as one.
  const wrappers = starts
    .filter((m, i) => /<svg[\s>]/.test(bodyOf(i)))
    .map((m) => m[1])
  const drawsSvg = (body) =>
    /<svg[\s>]/.test(body) ||
    wrappers.some((w) => new RegExp(`<${w}[\\s>/]`).test(body))
  starts.forEach((m, i) => {
    const body = bodyOf(i)
    if (!drawsSvg(body)) {
      return
    }
    // The values it switches on: compared (`kind === 'heart'`), a union type
    // (`'heart' | 'bookmark'`), or a key holding path data (`{ share: 'M3 4' }`).
    const q = `['"]([a-z][\\w.-]*)['"]`
    const tokens = [
      m[1],
      ...[
        ...body.matchAll(new RegExp(`[!=]==?\\s*${q}|${q}\\s*[!=]==?`, 'g')),
      ].map((t) => t[1] ?? t[2]),
      ...[
        ...body.matchAll(new RegExp(`${q}(?=\\s*\\|)|(?<=\\|\\s*)${q}`, 'g')),
      ].map((t) => t[1] ?? t[2]),
      ...[...body.matchAll(/\b([a-z][\w]*)\s*:\s*['"`]M/g)].map((t) => t[1]),
    ]
    for (const token of tokens) {
      const name = token.replace(/^Icon|Icon$/g, '').toLowerCase()
      if (names.has(name) && !code.includes(`/regular/${name}`)) {
        lines.add(`\`${token}\` → \`24/regular/${name}\``)
      }
    }
  })
  return [...lines]
}
