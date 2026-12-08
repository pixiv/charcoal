/** What the hook recognises in code: icon keys, icon renders, and icons drawn by hand. */

export const SKILL = 'choosing-charcoal-icons'

export const ICON_FILES = 'node_modules/@charcoal-ui/icon-files'

// One non-ASCII symbol character (Unicode So or Sm). Marks that read as text are excluded.
export const SYMBOL = '(?=[\\p{So}\\p{Sm}])[^\\x00-\\x7f©®™°±℃℉№〒♪〜]'

// Two or more bare empty elements written side by side, with nothing else in their
// parent: a hamburger, a 3×3 grid or three dots drawn with CSS. A `.map` of swatches,
// or parts that carry their own class, are not matched.
export const CSS_DRAWN =
  /<(\w+)\b[^>]*>(?:\s*<(?:i|span|b|em)\s*(?:\/>|>\s*<\/(?:i|span|b|em)>)){2,}\s*<\/\1>/

// An icon key written as a string or a prop value, captured without its quote.
export const KEY_IN_CODE =
  /['"`=]\s*((?:16|20|24|32)\/(?:(?:regular|solid)\/)?[A-Za-z][\w.-]*)/g

/** A size and a variant with no icon name after them (`24/regular`). @param {string} key */
export const isBareVariant = (key) => /^\d+\/(regular|solid)$/.test(key)

// Each way a Charcoal icon reaches the screen. Quotes may arrive escaped.
const ICON_USES = [
  // An icon key in a string or prop, wherever it sits: a tag pattern stops at the `>` of
  // an arrow function in an earlier prop.
  /(?:['"`]|=\s*)(?:16|20|24|32|Inline)\/(?:regular\/|solid\/|color\/)?[A-Za-z][\w.-]*/,
  /<Icon\b[^>]*\bname\s*=/,
  /<IconButton\b[^>]*\bicon\s*=/,
  /<pixiv-icon\b/,
  /@charcoal-ui\/icons\/react\//,
  /\bicon-v[12]-[a-z]/,
  // Hand-drawn stand-ins: an inline SVG, or an element whose whole text is symbols.
  // Agents reach for these when they do not look for Charcoal's own icon first.
  /<svg[\s>]/,
  new RegExp(`>\\s*(?:${SYMBOL})(?:\\s*(?:${SYMBOL})){0,3}\\s*<`, 'u'),
  CSS_DRAWN,
]

export const CODE_FILE = /\.(?:[cm]?[jt]sx?|vue|svelte)$/

/** @param {string} text */
export function rendersIcons(text) {
  return ICON_USES.some((pattern) => pattern.test(text))
}

/** Each icon use in the text, as the matched source. @param {string} text */
export const iconUses = (text) =>
  new Set(
    ICON_USES.flatMap((pattern) =>
      [...text.matchAll(new RegExp(pattern.source, `${pattern.flags}g`))].map(
        (m) => m[0],
      ),
    ),
  )

/** @param {string} c */
export const escapeRegExp = (c) => c.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&')
