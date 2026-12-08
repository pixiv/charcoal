/**
 * The second gate. An agent that loaded the skill only to get past the first deny
 * re-issues the names it first thought of, chosen by name or purpose. Each key, and each
 * icon drawn by hand, is sent back once per session to be checked against the design, so
 * a key first written in a later edit is still checked.
 */
import { join } from 'node:path'
import { iconKeys, standInIcons } from './catalog.mjs'
import {
  CSS_DRAWN,
  ICON_FILES,
  isBareVariant,
  KEY_IN_CODE,
  SYMBOL,
} from './patterns.mjs'
import { recheckReason } from './reasons.mjs'
import {
  exists,
  mark,
  readRanked,
  readShown,
  recordShown,
  writable,
} from './state.mjs'

/** @typedef {import('./tool-input.mjs').HookInput} HookInput */

/** Whole elements of the code matching any of the patterns, once each. */
const matches = (
  /** @type {string} */ code,
  /** @type {RegExp[]} */ patterns,
) => [
  ...new Set(
    patterns.flatMap((pattern) => [...code.matchAll(pattern)].map((m) => m[0])),
  ),
]

/**
 * Symbol characters opening or closing an element's text ("♡ 1,280", "保存 ▢") that are
 * new in this write.
 *
 * @param {string} code
 * @param {string} prior
 * @param {Set<string>} shown
 */
const newSymbols = (code, prior, shown) =>
  [
    ...new Set(
      [
        ...code.matchAll(new RegExp(`>\\s*(${SYMBOL})|(${SYMBOL})\\s*<`, 'gu')),
      ].map((m) => m[1] ?? m[2]),
    ),
  ].filter((c) => !shown.has(`symbol:${c}`) && !prior.includes(c))

/**
 * Parents drawing an icon with CSS on empty elements, new in this write, with their
 * whitespace collapsed.
 *
 * @param {string} code
 * @param {string} prior
 * @param {Set<string>} shown
 */
const newCssDrawn = (code, prior, shown) => {
  const flatPrior = prior.replace(/\s+/g, ' ')
  return [
    ...new Set(
      [...code.matchAll(new RegExp(CSS_DRAWN.source, 'g'))].map((m) =>
        m[0].replace(/\s+/g, ' '),
      ),
    ),
  ].filter((tag) => !shown.has(`css:${tag}`) && !flatPrior.includes(tag))
}

/** The icon keys written, once each. @param {string} code */
const writtenKeys = (code) =>
  [...new Set([...code.matchAll(KEY_IN_CODE)].map((m) => m[1]))].filter(
    (key) => !isBareVariant(key),
  )

/**
 * Icon-only controls with no accessible name (title alone is not enough), new in this
 * write. A hidden one is decoration; one spreading props gets its name from the caller.
 *
 * @param {string} code
 * @param {string} prior
 * @param {Set<string>} shown
 */
const unnamedControls = (code, prior, shown) =>
  matches(code, [
    /<IconButton\b[^>]*?\/?>/g,
    /<button\b[^>]*>\s*<Icon\b[^>]*\/>\s*<\/button>/g,
    /<button\b[^>]*>\s*<Icon(?!Button\b)[A-Z]\w*[^>]*\/>\s*<\/button>/g,
    // A close icon alone in a div is a close button that cannot be pressed.
    /<(div|span|b|i)\b[^>]*>\s*<Icon(?:Close\w*|X\d*)\b[^>]*\/>\s*<\/\1>/g,
    /<(div|span|b|i)\b[^>]*>\s*<Icon\s[^>]*name="\d+\/(?:Close|(?:regular|solid)\/x)"[^>]*\/>\s*<\/\1>/g,
  ]).filter(
    (tag) =>
      !/aria-label(ledby)?=|aria-hidden|\{\s*\.\.\./.test(tag) &&
      !shown.has(`unnamed:${tag}`) &&
      !prior.includes(tag),
  )

/** The icon's name without size, variant or punctuation. @param {string} key */
const base = (key) => key.split('/').at(-1).replaceAll('.', '').toLowerCase()

/**
 * What match-icon's rankings say about the keys of this write.
 *
 * @param {string[][]} recorded the rankings, as [box, key, margin]
 */
const rankingOf = (recorded) => {
  // The last key ranked first for each box the script was run on.
  const ranked = [...new Map(recorded)]
  const tops = new Map(ranked.map(([, key]) => [base(key), key]))
  // A key match-icon ranked first has been compared with the design already, and the
  // same icon at another size is the glyph that was compared.
  const compared = new Set(ranked.map(([, key]) => key))
  const sizeless = new Set([...compared].map((key) => key.replace(/^\d+/, '')))
  /** @param {string} key */
  const isCompared = (key) => sizeless.has(key.replace(/^\d+/, ''))
  return { ranked, tops, compared, isCompared }
}

/**
 * Written keys that disagree with the ranking: the same icon ranked first in another
 * generation (`24/Play` where it ranked `24/regular/play`), or a 2.0 key ranked first
 * nowhere (`24/regular/bell` where it ranked `24/regular/message`). A 1.0 key whose box
 * was not run is left alone.
 *
 * @param {string} code
 * @param {string} prior
 * @param {Set<string>} shown
 * @param {ReturnType<typeof rankingOf>} ranking
 */
const disagreements = (code, prior, shown, { tops, compared, isCompared }) =>
  writtenKeys(code)
    .filter(
      (key) =>
        !isCompared(key) && !shown.has(`ranked:${key}`) && !prior.includes(key),
    )
    .filter(
      (key) =>
        tops.has(base(key)) ||
        (compared.size > 0 && /\/(regular|solid)\//.test(key)),
    )
    .map((key) => [key, tops.get(base(key))])

/**
 * The reason to send this write back once, or undefined to let it through. Only where
 * the icon files are there to compare with.
 *
 * @param {HookInput} input
 * @param {string} code what the call writes
 * @param {string} prior the same files as the session found them
 * @param {string} stateDir
 * @param {string} loaded
 */
export async function recheck(input, code, prior, stateDir, loaded) {
  const cwd = input.cwd ?? process.cwd()
  if (
    !(await writable(stateDir)) ||
    !(await exists(join(cwd, ICON_FILES, 'v2/svg')))
  ) {
    return undefined
  }
  const shown = new Set(await readShown(loaded))
  const ranking = rankingOf(await readRanked(cwd, stateDir))

  const priorKeys = new Set(await iconKeys(prior, cwd))
  const keys = (await iconKeys(code, cwd)).filter(
    (line) =>
      !shown.has(line) &&
      !priorKeys.has(line) &&
      !ranking.isCompared(line.split('`')[1]),
  )
  const handDrawn =
    !shown.has('<svg>') && /<svg[\s>]/.test(code) && !/<svg[\s>]/.test(prior)
  const priorStandIns = new Set(await standInIcons(prior, cwd))
  const allStandIns = (await standInIcons(code, cwd)).filter(
    (line) => !priorStandIns.has(line),
  )
  const standIns = allStandIns.filter((line) => !shown.has(line))
  // A stand-in for an icon the script ranked first is sent back once more, now with the
  // ranking as evidence.
  const rankedStandIns = allStandIns
    .map((line) => [line.split('`')[1], line.split('`')[3]])
    .filter(
      ([token, key]) =>
        ranking.compared.has(key) && !shown.has(`ranked-standin:${token}`),
    )
  const disagree = disagreements(code, prior, shown, ranking)
  const symbols = newSymbols(code, prior, shown)
  const unnamed = unnamedControls(code, prior, shown)
  const cssDrawn = newCssDrawn(code, prior, shown)

  if (
    keys.length === 0 &&
    !handDrawn &&
    standIns.length === 0 &&
    disagree.length === 0 &&
    rankedStandIns.length === 0 &&
    symbols.length === 0 &&
    unnamed.length === 0 &&
    cssDrawn.length === 0
  ) {
    return undefined
  }
  // Every whole screen sent back comes back shorter, so a second large write goes
  // through and what it would be sent back for is asked for at the end, on the file.
  if (!input.at_stop && code.length > 2000) {
    if (await exists(`${loaded}-large`)) {
      await mark(`${loaded}-deferred`)
      return undefined
    }
    await mark(`${loaded}-large`)
  }
  await recordShown(loaded, [
    ...keys,
    ...standIns,
    ...disagree.map(([key]) => `ranked:${key}`),
    ...rankedStandIns.map(([token]) => `ranked-standin:${token}`),
    ...symbols.map((c) => `symbol:${c}`),
    ...unnamed.map((tag) => `unnamed:${tag}`),
    ...cssDrawn.map((tag) => `css:${tag}`),
    ...(handDrawn ? ['<svg>'] : []),
  ])
  const pairs = keys.filter((line) => line.includes(' → '))
  return recheckReason(
    {
      pairs,
      others: keys.filter((line) => !pairs.includes(line)),
      standIns,
      ranked: ranking.ranked,
      disagree,
      rankedStandIns,
      symbols,
      unnamed,
      cssDrawn,
    },
    handDrawn,
  )
}
