/**
 * Claude Code hook for the charcoal plugin: makes an agent load choosing-charcoal-icons
 * before it writes code that renders a Charcoal icon.
 *
 * Agents implementing a design write icon names from memory and never call the skill,
 * whatever its description says. Those names are mostly Icons 1.0, whose glyphs differ
 * from the Icons 2.0 ones current designs are drawn with, so the screen ships the wrong
 * pictures. A write that renders icons is denied until the skill has been loaded in the
 * session; after that every icon name is allowed, 1.0 included, because a design drawn
 * with 1.0 glyphs is matched by 1.0 names.
 *
 * - PreToolUse on Skill, PostToolUse on Read: record that the skill has been loaded.
 * - PreToolUse on a code write (Write / Edit / MultiEdit, or a shell redirect into a code
 *   file): deny it while it renders icons and the skill has not been loaded.
 *
 * The reason is written as facts from the project's tooling, the form the deprecated-API
 * hook found agents act on.
 */
import { createHash } from 'node:crypto'
import { constants, mkdirSync } from 'node:fs'
import {
  access,
  appendFile,
  readFile,
  readdir,
  realpath,
  rm,
  writeFile,
} from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SKILL = 'choosing-charcoal-icons'

// One non-ASCII symbol character (Unicode So or Sm). Marks that read as text are excluded.
const SYMBOL = '(?=[\\p{So}\\p{Sm}])[^\\x00-\\x7f©®™°±℃℉№〒♪〜]'
// Two or more bare empty elements written side by side, with nothing else in their
// parent: a hamburger, a 3×3 grid or three dots drawn with CSS. A `.map` of swatches,
// or parts that carry their own class, are not matched.
const CSS_DRAWN =
  /<(\w+)\b[^>]*>(?:\s*<(?:i|span|b|em)\s*(?:\/>|>\s*<\/(?:i|span|b|em)>)){2,}\s*<\/\1>/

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
const CODE_FILE = /\.(?:[cm]?[jt]sx?|vue|svelte)$/
// A shell command that writes a code file: a redirect, tee, or in-place sed/perl.
const BASH_CODE_WRITE =
  /(?:>|\btee\b|sed -i[^;|&]*|perl -pi[^;|&]*)\s*['"]?[^\s'";|&]*\.(?:[cm]?[jt]sx?|vue|svelte)\b/

// The script beside this hook that ranks the installed icons against a design image.
const MATCH = `node "${join(dirname(fileURLToPath(import.meta.url)), 'match-icon.mjs')}" design.png <x,y,w,h>...`
const MATCH_HINT = `To compare glyphs, run \`${MATCH}\` from the project root, one box per icon from design-spec.md (its instance, or the icon button around it): it ranks every installed Icons 2.0 and 1.0 glyph against the design. Choose from the top of that ranking, not from the button's purpose or the frame's name.`

export const GATE_REASON =
  'Project tooling (charcoal plugin): this write renders icons (a Charcoal icon, or one drawn by hand as an inline SVG or a symbol character), and the choosing-charcoal-icons skill has not been loaded in this session. Charcoal ships its icons as two sets whose glyphs differ: Icons 1.0 names such as `24/Add` are mostly filled, Icons 2.0 names such as `24/regular/add` are outlined, and a remembered name often draws a different picture from the design. In this project the icon names for a design are chosen with that skill, so writes that render icons stay blocked until it has been loaded, with the Skill tool where there is one or by reading its SKILL.md. This write was not applied: the file is unchanged. Once the skill is loaded, choose each icon name again with its steps (compare each glyph in the design with the candidate icons), then write the whole file again with the names that result. ' +
  MATCH_HINT

/**
 * The reason for the second gate. Icons 1.0 keys with an Icons 2.0 namesake are listed
 * beside it with the h13 wording that moved agents to the outlined key where the design
 * is outlined; every other key not yet checked is sent back to be compared with the
 * design, with no key suggested.
 *
 * @param {{ pairs: string[], others: string[] }} keys
 * @param {boolean} handDrawn
 */
export const recheckReason = (
  {
    pairs,
    others,
    standIns = [],
    ranked = [],
    disagree = [],
    rankedStandIns = [],
    symbols = [],
    unnamed = [],
    cssDrawn = [],
  },
  handDrawn = false,
) =>
  [
    'Project tooling (charcoal plugin): this write checks its icons once against the design.',
    ...(pairs.length > 0
      ? [
          'These Icons 1.0 names have an Icons 2.0 namesake with a different glyph:',
          ...pairs.map((pair) => `- ${pair}`),
          'Icons 1.0 draws these mostly filled or with thick strokes; the Icons 2.0 `regular` namesake draws the outline. Look at each of these icons in the design (design.png or the screenshot): where it is drawn as an outline, use the 2.0 key, registered with the `register-icons.ts` shown in the choosing-charcoal-icons skill; where it is filled or thick like the 1.0 glyph, keep the 1.0 key.',
        ]
      : []),
    ...(others.length > 0
      ? [
          'These keys have not been compared with the design yet:',
          ...others.map((key) => `- ${key}`),
          'Look at each of these icons in the design and compare its glyph with the SVG of its key: Icons 2.0 in `node_modules/@charcoal-ui/icon-files/v2/svg/<size>/regular/`, Icons 1.0 in `node_modules/@charcoal-ui/icon-files/svg/<size>/`. Frame and layer names in design-spec.md describe where an icon sits and what it is for, not what it looks like. Where the glyph differs, list both directories and use the key whose glyph matches the design.',
        ]
      : []),
    ...(disagree.length > 0 || rankedStandIns.length > 0
      ? [
          'match-icon ranked these keys first, for the boxes it was run on:',
          ...ranked.map(([box, key]) => `- ${box}: \`${key}\``),
          ...(rankedStandIns.length > 0
            ? [
                'This write draws by hand icons the script ranked first as Charcoal icons:',
                ...rankedStandIns.map(
                  ([token, key]) => `- \`${token}\` → ranked \`${key}\``,
                ),
                'The ranking is the comparison with the design: render these with the ranked key, not by hand. A note in design-spec.md that an icon is not in Charcoal does not hold for them.',
              ]
            : []),
          ...(disagree.some(([, top]) => top)
            ? [
                'This write uses these icons in another generation:',
                ...disagree
                  .filter(([, top]) => top)
                  .map(([key, top]) => `- \`${key}\` → ranked \`${top}\``),
              ]
            : []),
          ...(disagree.some(([, top]) => !top)
            ? [
                'These Icons 2.0 keys were not ranked first for any box:',
                ...disagree
                  .filter(([, top]) => !top)
                  .map(([key]) => `- \`${key}\``),
              ]
            : []),
          ...(disagree.length > 0
            ? [
                'Where one of these is the icon in a box above, use the key ranked first there; for an icon whose box was not run yet, run match-icon on it and use its first key.',
              ]
            : []),
        ]
      : []),
    ...(standIns.length > 0
      ? [
          'These icons are drawn by hand (an inline <svg>, CSS, or a symbol character) under the name of an Icons 2.0 icon:',
          ...standIns.map((line) => `- ${line}`),
          'Compare each with the design (the match-icon script below ranks the glyph there) and use the Charcoal key wherever it matches; keep a hand-drawn stand-in only where no Charcoal icon does.',
        ]
      : []),
    ...(unnamed.length > 0
      ? [
          'These controls show only an icon and have no accessible name (title alone is not enough):',
          ...unnamed.map((tag) => `- ${tag}`),
          'Make each one an `IconButton` or `button` with aria-label naming what it does (閉じる, 通知, いいね…), in the language of the screen.',
        ]
      : []),
    ...(symbols.length > 0
      ? [
          `This write stands symbol characters in for icons: ${symbols.map((c) => `\`${c}\``).join(' ')}. Run match-icon on the box of each such icon from design-spec.md and use the Charcoal key it ranks first, unless the design really draws that character as text.`,
        ]
      : []),
    ...(cssDrawn.length > 0
      ? [
          'This write draws icons with CSS on empty elements (bars, dots or a grid):',
          ...cssDrawn.map((tag) => `- ${tag}`),
          'Run match-icon on the box of each such icon from design-spec.md and render the Charcoal key it ranks first in place of the empty elements.',
        ]
      : []),
    ...(handDrawn
      ? [
          'This write draws icons by hand with `<svg>`. Icons 2.0 `regular` may already have the glyph: list `node_modules/@charcoal-ui/icon-files/v2/svg/24/regular` (or `16/`) and use the Charcoal key (for example `24/regular/heart`) wherever one matches the design; keep a hand-drawn icon only where none does.',
        ]
      : []),
    MATCH_HINT,
    'This write was not applied. Write the whole file again with the keys that result; nothing listed here is sent back again.',
  ].join('\n')

const ICON_FILES = 'node_modules/@charcoal-ui/icon-files'

/**
 * Each icon key in the code, once, as a reason line: an Icons 1.0 key gets its Icons 2.0
 * `regular` namesake beside it where the project has one.
 *
 * @param {string} code
 * @param {string} cwd
 */
async function iconKeys(code, cwd) {
  const lines = new Map()
  const listings = new Map()
  for (const [, key] of code.matchAll(
    /['"`=]\s*((?:16|20|24|32)\/(?:(?:regular|solid)\/)?[A-Za-z][\w.-]*)/g,
  )) {
    if (lines.has(key) || /^\d+\/(regular|solid)$/.test(key)) {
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
 * The default directory for the hook's state: the user's own cache, closed to other users,
 * so nobody else can plant a ranking or read the copies of files kept for comparison.
 */
const privateStateDir = () => {
  const dir = join(homedir(), '.cache', 'charcoal-icons')
  mkdirSync(dir, { recursive: true, mode: 0o700 })
  return dir
}

/** A line match-icon writes: box, the key ranked first, and its lead over the second. */
const RANKED_LINE = /^[\d,@.]+\t[\w./-]+(?:\t[\d.]+)?$/

/**
 * The rankings recorded for the project in cwd, as [box, key, margin].
 *
 * @param {string} cwd
 * @param {string} stateDir
 */
const readRanked = async (cwd, stateDir) =>
  (await readFile(rankedFile(cwd, stateDir), 'utf8').catch(() => ''))
    .split('\n')
    .filter((line) => RANKED_LINE.test(line))
    .map((line) => line.split('\t'))

/**
 * Where match-icon records the key it ranked first for each box, for the project in cwd.
 * The script writes it; the hook compares written keys with it.
 *
 * @param {string} cwd
 * @param {string} [stateDir]
 */
export const rankedFile = (cwd, stateDir = privateStateDir()) =>
  join(
    stateDir,
    `charcoal-icons-ranked-${createHash('sha1').update(resolve(cwd)).digest('hex').slice(0, 12)}`,
  )

/**
 * Elements that stand in for an icon by hand, named after an Icons 2.0 `regular` icon the
 * project has: an empty element (drawn with CSS) or one holding a single symbol character,
 * whose class is that icon's name. As `` `heart` → `24/regular/heart` `` lines.
 *
 * @param {string} code
 * @param {string} cwd
 */
async function standInIcons(code, cwd) {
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

/** @param {string} text */
export function rendersIcons(text) {
  return ICON_USES.some((pattern) => pattern.test(text))
}

/** Each icon use in the text, as the matched source. @param {string} text */
const iconUses = (text) =>
  new Set(
    ICON_USES.flatMap((pattern) =>
      [...text.matchAll(new RegExp(pattern.source, `${pattern.flags}g`))].map(
        (m) => m[0],
      ),
    ),
  )

/** The code files with icons the session has tried to write, each with its record. */
const filesOf = (input, stateDir) =>
  join(stateDir, `charcoal-icons-files-${input.session_id ?? 'unknown'}`)

/** What later large writes would have been sent back for, read from the files as they are. */
async function leftAtStop(input, stateDir, listed, cwd) {
  let [content, prior] = ['', '']
  for (const [path, record] of listed
    .trim()
    .split('\n')
    .map((line) => line.split('\t'))) {
    if (!path.startsWith(`${cwd}/`)) {
      continue
    }
    const now = await readFile(path, 'utf8').catch(() => '')
    content += `${now}\n`
    prior += `${await readFile(record, 'utf8').catch(() => '')}\n`
  }
  const call = {
    session_id: input.session_id,
    cwd,
    hook_event_name: 'PreToolUse',
    tool_name: 'Write',
    tool_input: { file_path: 'screen.tsx', content },
    at_stop: true,
    prior,
  }
  const reason = await respond(call, { stateDir })
  return reason
    ?.split('\n')
    .filter((line) => !/^Project tooling|not applied/.test(line))
    .join('\n')
}

/**
 * What is left when the agent is about to finish, or undefined: a file whose write was
 * denied and never made, and icons match-icon ranked first that no screen renders. Said
 * once a session, against the files on disk, so no further write is denied for it.
 *
 * @param {{ session_id?: string, cwd?: string, stop_hook_active?: boolean }} input
 * @param {string} stateDir
 * @param {string} loaded
 */
async function stopReason(input, stateDir, loaded) {
  const said = `${loaded}-stopped`
  const listed = await readFile(filesOf(input, stateDir), 'utf8').catch(
    () => '',
  )
  if (input.stop_hook_active || listed === '' || (await exists(said))) {
    return undefined
  }
  const cwd = input.cwd ?? process.cwd()
  const unwritten = []
  let screens = ''
  for (const [path, record] of listed
    .trim()
    .split('\n')
    .map((line) => line.split('\t'))) {
    const now = await readFile(path, 'utf8').catch(() => '')
    // A write to a mistyped path outside the project is no screen left unwritten.
    const inside = path.startsWith(`${cwd}/`)
    if (
      inside &&
      now === (await readFile(record, 'utf8').catch(() => undefined))
    ) {
      unwritten.push(path)
    }
    // A .ts module registers icons; it does not render them.
    if (!/\.[cm]?ts$/.test(path)) {
      screens += `${now}\n`
    }
  }
  const flat = (text) => text.replace(/[.\-_]/g, '').toLowerCase()
  const text = flat(screens)
  const rendered = (key) => {
    const [, ...rest] = key.split('/')
    return (
      new RegExp(
        `(?:16|20|24|32|inline)/${flat(rest.join('/'))}(?![a-z0-9])`,
      ).test(text) ||
      (text.includes(`/${rest.length > 1 ? `${rest[0]}/` : ''}\${`) &&
        new RegExp(`['"\`]${flat(rest.at(-1))}['"\`]`).test(text)) ||
      text.includes(`iconv${rest.length > 1 ? 2 : 1}${flat(rest.at(-1))}`)
    )
  }
  const ranked = await readRanked(cwd, stateDir)
  // A top that barely leads came from a badly cut box (`24/Archive` by 0.005 beside a
  // bookmark); asking for it at the end replaces a right icon with a wrong one.
  const unused =
    screens.trim() === ''
      ? []
      : [...new Map(ranked.map(([box, ...rest]) => [box, rest]))]
          .filter(
            ([, [key, margin]]) => Number(margin) >= 0.02 && !rendered(key),
          )
          .map(([box, [key]]) => [box, key])
  const deferred =
    (await exists(`${loaded}-deferred`)) && screens.trim() !== ''
      ? await leftAtStop(input, stateDir, listed, cwd)
      : undefined
  // Stand-ins sent back once that the files still hold: the agent wrote them again. A
  // symbol counts only as an element's whole text; one beside text ("♡ 1,280") is left.
  const shown = (
    await readFile(`${loaded}-rechecked`, 'utf8').catch(() => '')
  ).split('\n')
  const flatScreens = screens.replace(/\s+/g, ' ')
  const kept = [
    ...shown
      .filter((line) => line.startsWith('css:'))
      .map((line) => line.slice(4))
      .filter((tag) => flatScreens.includes(tag)),
    ...shown
      .filter((line) => line.startsWith('symbol:'))
      .map((line) => line.slice(7))
      .filter((c) =>
        new RegExp(
          `>\\s*${c.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&')}\\s*<`,
          'u',
        ).test(screens),
      )
      .map((c) => `\`${c}\``),
  ]
  if (
    unwritten.length === 0 &&
    unused.length === 0 &&
    deferred === undefined &&
    kept.length === 0
  ) {
    return undefined
  }
  await writeFile(said, '').catch(() => undefined)
  if (!(await exists(said))) {
    return undefined
  }
  return [
    'Project tooling (charcoal plugin): the icons of this work are not finished.',
    ...(unwritten.length > 0
      ? [
          'These files hold what they held before this session; every write to them was blocked and none was made again:',
          ...unwritten.map((path) => `- \`${path}\``),
          'Write each whole file now, with its icons.',
        ]
      : []),
    ...(unused.length > 0
      ? [
          'match-icon ranked these first, and no screen renders them:',
          ...unused.map(([box, key]) => `- ${box}: \`${key}\``),
          'Where a box is centred on an icon of the design, render that key there if a CSS shape, a symbol or nothing stands for it now. Leave a box that was only a trial, an icon a Charcoal component draws there itself (the chevron of a dropdown), and an icon already rendered at that place, unless the design shows the ranked glyph there. An icon that is a control (close, notifications, like, menu) is an `IconButton` or `button` with an `aria-label`, never a bare `div` or `span`.',
        ]
      : []),
    ...(deferred === undefined
      ? []
      : [
          deferred,
          'Change only those places in the files as they are, with small edits; keep everything else of the screen.',
        ]),
    ...(kept.length > 0
      ? [
          'These were sent back as icons drawn by hand (CSS on empty elements, or a symbol character), and the files still hold them:',
          ...kept.map((item) => `- ${item}`),
          `Run ${MATCH} on the box of each, and replace it with the Charcoal key ranked first, with small edits. Keep one only where the design draws it as text or a plain shape, and say so in your final message.`,
        ]
      : []),
  ].join('\n')
}

/**
 * The files this call writes as they were when the session first wrote to them. Icons
 * already there were not chosen in this session: editing near them is not choosing them,
 * and existing UI is not to be migrated for an unrelated change. What the session wrote
 * itself stays checked, because the record is taken before its first write.
 *
 * @param {{ session_id?: string, cwd?: string, tool_name?: string, tool_input?: Record<string, unknown> }} input
 * @param {string} stateDir
 */
async function priorCode(input, stateDir) {
  const cwd = input.cwd ?? process.cwd()
  const texts = []
  for (const file of targetFiles(input)) {
    const path = resolve(cwd, file)
    const record = join(
      stateDir,
      `charcoal-icons-before-${input.session_id ?? 'unknown'}-${createHash('sha1').update(path).digest('hex').slice(0, 12)}`,
    )
    let text = await readFile(record, 'utf8').catch(() => undefined)
    if (text === undefined) {
      text = await readFile(path, 'utf8').catch(() => '')
      await writeFile(record, text).catch(() => undefined)
      await appendFile(filesOf(input, stateDir), `${path}\t${record}\n`).catch(
        () => undefined,
      )
    }
    texts.push(text)
  }
  return texts.join('\n')
}

/**
 * The code a tool call would write, or undefined when it writes no code file.
 *
 * @param {{ tool_name?: string, tool_input?: Record<string, unknown> }} input
 */
function writtenCode(input) {
  const tool = input.tool_name ?? ''
  const args = input.tool_input ?? {}
  if (['Write', 'Edit', 'MultiEdit'].includes(tool)) {
    if (!CODE_FILE.test(String(args.file_path ?? ''))) {
      return undefined
    }
    // The raw text, newlines intact: a symbol a formatter put on its own line has to
    // match here exactly as it does in a heredoc.
    const edits = Array.isArray(args.edits)
      ? args.edits.map((edit) => edit?.new_string)
      : []
    return [args.content, args.new_string, ...edits]
      .filter((text) => typeof text === 'string')
      .join('\n')
  }
  if (tool === 'Bash') {
    const command = String(args.command ?? '')
    // A key searched for beside a write is not one it writes.
    return BASH_CODE_WRITE.test(command)
      ? command.replace(
          /(^|[;|&]\s*)(?:grep|rg)\b(?:\s+(?:"[^"\n]*"|'[^'\n]*'|[^\s;|&"'<>]+))+/gm,
          '$1',
        )
      : undefined
  }
  if (tool === 'apply_patch') {
    return patchedCode(String(args.command ?? ''))
  }
  return undefined
}

/**
 * The lines a Codex `apply_patch` adds to code files, or undefined when it adds none.
 * Removed and context lines are left out: deleting an icon is not rendering one.
 *
 * @param {string} patch
 */
function patchedCode(patch) {
  const added = []
  let inCode = false
  for (const line of patch.split('\n')) {
    const file = /^\*\*\* (?:Add|Update) File: (.+)$/.exec(line)
    if (file) {
      inCode = CODE_FILE.test(file[1].trim())
    } else if (line.startsWith('*** ')) {
      inCode = false
    } else if (inCode && line.startsWith('+')) {
      added.push(line.slice(1))
    }
  }
  return added.length > 0 ? added.join('\n') : undefined
}

/** @param {string} dir */
const writable = (dir) =>
  access(dir, constants.W_OK).then(
    () => true,
    () => false,
  )

/**
 * Records that the skill has been loaded. A failure stays silent; the deny path checks
 * that the directory is writable, so it cannot leave writes blocked for good.
 *
 * @param {string} path
 */
const record = (path) => writeFile(path, '').catch(() => undefined)

/**
 * Records that the skill has been loaded. The first time in a session it also clears the
 * project's match-icon ranking: a cell or a re-run reusing the path must not be judged by
 * a ranking from another session.
 *
 * @param {string} loaded
 * @param {string} cwd
 * @param {string} stateDir
 */
async function markLoaded(loaded, cwd, stateDir) {
  if (!(await exists(loaded))) {
    await rm(rankedFile(cwd, stateDir), { force: true }).catch(() => undefined)
  }
  await record(loaded)
}

/**
 * Whether a shell command prints this skill's SKILL.md from a path that exists.
 *
 * @param {string} command
 * @param {string} cwd
 */
async function readsSkill(command, cwd) {
  for (const part of command.split(/;|&&|\|\||\n/)) {
    if (!/\b(?:cat|sed|head|tail|less|more|bat|awk|nl)\b/.test(part)) {
      continue
    }
    for (const [path] of part.matchAll(/[^\s'"|<>()]+\/SKILL\.md/g)) {
      if (
        path.endsWith(`${SKILL}/SKILL.md`) &&
        (await exists(resolve(cwd, path)))
      ) {
        return true
      }
    }
  }
  return false
}

/** @param {string} path */
const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  )

/**
 * The hook's stdout for one event, or undefined to stay silent.
 *
 * @param {{ session_id?: string, cwd?: string, hook_event_name?: string, tool_name?: string, tool_input?: Record<string, unknown> }} input
 * @param {{ stateDir?: string }} [options]
 */
export async function respond(input, { stateDir = privateStateDir() } = {}) {
  const loaded = join(
    stateDir,
    `charcoal-icons-loaded-${input.session_id ?? 'unknown'}`,
  )
  const args = input.tool_input ?? {}

  if (input.tool_name === 'Skill' && String(args.skill ?? '').endsWith(SKILL)) {
    await markLoaded(loaded, input.cwd ?? process.cwd(), stateDir)
    return undefined
  }
  // Claude Code reads it with Read; Codex has no Skill tool and runs cat on the file.
  if (
    (input.tool_name === 'Read' &&
      String(args.file_path ?? '').includes(`${SKILL}/SKILL.md`)) ||
    (input.hook_event_name === 'PostToolUse' &&
      input.tool_name === 'Bash' &&
      String(args.command ?? '').includes(`${SKILL}/SKILL.md`))
  ) {
    await markLoaded(loaded, input.cwd ?? process.cwd(), stateDir)
    return undefined
  }
  if (input.hook_event_name === 'Stop') {
    const reason = await stopReason(input, stateDir, loaded)
    return reason === undefined
      ? undefined
      : JSON.stringify({ decision: 'block', reason })
  }
  if (input.hook_event_name !== 'PreToolUse') {
    return undefined
  }
  // Recorded before the shell reads it as well: a PostToolUse that never arrives would
  // leave every later write denied, and one arriving after a match-icon run chained to
  // the read would clear that run's ranking.
  if (
    input.tool_name === 'Bash' &&
    (await readsSkill(String(args.command ?? ''), input.cwd ?? process.cwd()))
  ) {
    await markLoaded(loaded, input.cwd ?? process.cwd(), stateDir)
  }

  const code = writtenCode(input)
  if (code === undefined || !rendersIcons(code)) {
    return undefined
  }
  const prior = input.at_stop ? input.prior : await priorCode(input, stateDir)
  const priorUses = iconUses(prior)
  if (![...iconUses(code)].some((use) => !priorUses.has(use))) {
    return undefined
  }
  if (await exists(loaded)) {
    // Second gate: an agent that loaded the skill only to get past the first deny
    // re-issues the names it first thought of, chosen by name or purpose. Each key, and
    // hand-drawing, is sent back once per session to be checked against the design, so a
    // key first written in a later edit is still checked. Only where the icon files are
    // there to compare with.
    const cwd = input.cwd ?? process.cwd()
    if (
      !(await writable(stateDir)) ||
      !(await exists(join(cwd, ICON_FILES, 'v2/svg')))
    ) {
      return undefined
    }
    const rechecked = `${loaded}-rechecked`
    const shown = new Set(
      (await readFile(rechecked, 'utf8').catch(() => '')).split('\n'),
    )
    const priorKeys = new Set(await iconKeys(prior, cwd))
    let keys = (await iconKeys(code, cwd)).filter(
      (line) => !shown.has(line) && !priorKeys.has(line),
    )
    const handDrawn =
      !shown.has('<svg>') && /<svg[\s>]/.test(code) && !/<svg[\s>]/.test(prior)
    const priorStandIns = new Set(await standInIcons(prior, cwd))
    const allStandIns = (await standInIcons(code, cwd)).filter(
      (line) => !priorStandIns.has(line),
    )
    const standIns = allStandIns.filter((line) => !shown.has(line))
    // A symbol opening or closing an element's text: "♡ 1,280", "保存 ▢".
    const symbols = [
      ...new Set(
        [
          ...code.matchAll(
            new RegExp(`>\\s*(${SYMBOL})|(${SYMBOL})\\s*<`, 'gu'),
          ),
        ].map((m) => m[1] ?? m[2]),
      ),
    ].filter((c) => !shown.has(`symbol:${c}`) && !prior.includes(c))
    const cssDrawn = [
      ...new Set(
        [...code.matchAll(new RegExp(CSS_DRAWN.source, 'g'))].map((m) =>
          m[0].replace(/\s+/g, ' '),
        ),
      ),
    ].filter(
      (tag) =>
        !shown.has(`css:${tag}`) && !prior.replace(/\s+/g, ' ').includes(tag),
    )
    // The last key ranked first for each box the script was run on.
    const ranked = [...new Map(await readRanked(cwd, stateDir))]
    // A written key disagrees when match-icon ranked the same icon first in another
    // generation (`24/Play` where it ranked `24/regular/play`). A key whose box was not
    // run is left alone.
    const base = (key) =>
      key.split('/').at(-1).replaceAll('.', '').toLowerCase()
    const tops = new Map(ranked.map(([, key]) => [base(key), key]))
    // A key match-icon ranked first has been compared with the design already.
    const compared = new Set(ranked.map(([, key]) => key))
    // The same icon at another size is the glyph that was compared.
    const sizeless = new Set(
      [...compared].map((key) => key.replace(/^\d+/, '')),
    )
    const isCompared = (key) => sizeless.has(key.replace(/^\d+/, ''))
    keys = keys.filter((line) => !isCompared(line.split('`')[1]))
    const written = [
      ...new Set(
        [
          ...code.matchAll(
            /['"`=]\s*((?:16|20|24|32)\/(?:(?:regular|solid)\/)?[A-Za-z][\w.-]*)/g,
          ),
        ].map((m) => m[1]),
      ),
    ].filter((key) => !/^\d+\/(regular|solid)$/.test(key))
    // A 2.0 key ranked first nowhere is sent back too (`24/regular/bell` where the script
    // ranked `24/regular/message`); a 1.0 key whose box was not run is left alone.
    const disagree = written
      .filter(
        (key) =>
          !isCompared(key) &&
          !shown.has(`ranked:${key}`) &&
          !prior.includes(key),
      )
      .filter(
        (key) =>
          tops.has(base(key)) ||
          (compared.size > 0 && /\/(regular|solid)\//.test(key)),
      )
      .map((key) => [key, tops.get(base(key))])
    // A stand-in for an icon the script ranked first is sent back once more, now with
    // the ranking as evidence.
    const rankedStandIns = allStandIns
      .map((line) => [line.split('`')[1], line.split('`')[3]])
      .filter(
        ([token, key]) =>
          compared.has(key) && !shown.has(`ranked-standin:${token}`),
      )
    // Icon-only buttons with no accessible name.
    const unnamed = [
      ...new Set([
        ...[...code.matchAll(/<IconButton\b[^>]*?\/?>/g)].map((m) => m[0]),
        ...[
          ...code.matchAll(/<button\b[^>]*>\s*<Icon\b[^>]*\/>\s*<\/button>/g),
        ].map((m) => m[0]),
        ...[
          ...code.matchAll(
            /<button\b[^>]*>\s*<Icon(?!Button\b)[A-Z]\w*[^>]*\/>\s*<\/button>/g,
          ),
        ].map((m) => m[0]),
        // A close icon alone in a div is a close button that cannot be pressed.
        ...[
          ...code.matchAll(
            /<(div|span|b|i)\b[^>]*>\s*<Icon(?:Close\w*|X\d*)\b[^>]*\/>\s*<\/\1>/g,
          ),
        ].map((m) => m[0]),
        ...[
          ...code.matchAll(
            /<(div|span|b|i)\b[^>]*>\s*<Icon\s[^>]*name="\d+\/(?:Close|(?:regular|solid)\/x)"[^>]*\/>\s*<\/\1>/g,
          ),
        ].map((m) => m[0]),
      ]),
      // A hidden one is decoration; one spreading props gets its name from the caller.
    ].filter(
      (tag) =>
        !/aria-label(ledby)?=|aria-hidden|\{\s*\.\.\./.test(tag) &&
        !shown.has(`unnamed:${tag}`) &&
        !prior.includes(tag),
    )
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
        await writeFile(`${loaded}-deferred`, '').catch(() => undefined)
        return undefined
      }
      await writeFile(`${loaded}-large`, '').catch(() => undefined)
    }
    await appendFile(
      rechecked,
      [
        ...keys,
        ...standIns,
        ...disagree.map(([key]) => `ranked:${key}`),
        ...rankedStandIns.map(([token]) => `ranked-standin:${token}`),
        ...symbols.map((c) => `symbol:${c}`),
        ...unnamed.map((tag) => `unnamed:${tag}`),
        ...cssDrawn.map((tag) => `css:${tag}`),
        ...(handDrawn ? ['<svg>'] : []),
      ]
        .map((line) => `${line}\n`)
        .join(''),
    ).catch(() => undefined)
    const pairs = keys.filter((line) => line.includes(' → '))
    const reason = recheckReason(
      {
        pairs,
        others: keys.filter((line) => !pairs.includes(line)),
        standIns,
        ranked,
        disagree,
        rankedStandIns,
        symbols,
        unnamed,
        cssDrawn,
      },
      handDrawn,
    )
    return input.at_stop ? reason : deny(reason, input)
  }
  // A deny is only fair while loading the skill can lift it. Where the record cannot be
  // written, every later write would be denied however often the skill is read.
  if (!(await writable(stateDir))) {
    return undefined
  }
  return deny(GATE_REASON, input)
}

/** @param {string} reason */
/**
 * The code files a tool call would have written.
 *
 * @param {{ tool_name?: string, tool_input?: Record<string, unknown> }} input
 */
function targetFiles(input) {
  const args = input.tool_input ?? {}
  if (input.tool_name === 'Bash') {
    return [
      ...new Set(
        String(args.command ?? '').match(
          /[^\s'";|&<>]+\.(?:[cm]?[jt]sx?|vue|svelte)\b/g,
        ) ?? [],
      ),
    ].filter((file) => !/(?:^|\/)node_modules\//.test(file))
  }
  if (input.tool_name === 'apply_patch') {
    return [
      ...String(args.command ?? '').matchAll(
        /^\*\*\* (?:Add|Update) File: (.+)$/gm,
      ),
    ].map((m) => m[1].trim())
  }
  return args.file_path ? [String(args.file_path)] : []
}

/**
 * A deny opens by naming what was not written: an agent denied mid-task otherwise goes
 * on to patch the file it believes it wrote, and the scaffold ships.
 *
 * @param {string} reason
 * @param {{ tool_name?: string, tool_input?: Record<string, unknown> }} input
 */
const deny = (reason, input) => {
  const files = targetFiles(input)
  const head = `NOT WRITTEN: ${files.length > 0 ? files.map((f) => `\`${f}\``).join(', ') : 'the file'} is unchanged; this tool call did not run${input.tool_name === 'Bash' ? ' (nor anything else in the same command)' : ''}. Do not edit it as if this content were there: write it again in full once the steps below are done.`
  return JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: `${head}\n${reason}`,
    },
  })
}

// Node realpaths the entry module, so the path in argv has to be resolved to match.
const mainUrl = await realpath(resolve(process.argv[1] ?? '')).then(
  (path) => pathToFileURL(path).href,
  () => undefined,
)

if (mainUrl !== undefined && import.meta.url === mainUrl) {
  // A broken hook must never block the agent's work, so any failure stays silent.
  try {
    const chunks = []
    for await (const chunk of process.stdin) {
      chunks.push(chunk)
    }
    const input = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
    const out = await respond(input)
    if (out) {
      process.stdout.write(out)
    }
  } catch {
    // Nothing to report: the tool call goes ahead as if no hook were installed.
  }
}
