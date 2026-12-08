/**
 * The check when the agent is about to finish, said once a session against the files on
 * disk, so no further write is denied for it.
 */
import { readFile } from 'node:fs/promises'
import { checkWrite } from './gate.mjs'
import { escapeRegExp } from './patterns.mjs'
import { MATCH } from './reasons.mjs'
import { exists, mark, readRanked, readShown, writtenFiles } from './state.mjs'

/** @typedef {import('./tool-input.mjs').HookInput} HookInput */

/**
 * What later large writes would have been sent back for, read from the files as they are.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 * @param {string[][]} files
 * @param {string} cwd
 * @param {string} loaded
 */
async function leftAtStop(input, stateDir, files, cwd, loaded) {
  let [content, prior] = ['', '']
  for (const [path, record] of files) {
    if (!path.startsWith(`${cwd}/`)) {
      continue
    }
    content += `${await readFile(path, 'utf8').catch(() => '')}\n`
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
  return (await checkWrite(call, stateDir, loaded))
    ?.split('\n')
    .filter((line) => !/^Project tooling|not applied/.test(line))
    .join('\n')
}

/**
 * Whether the screens render the key, at any size, by key, by a template on its name, or
 * by a class.
 *
 * @param {string} screens
 */
const renderedIn = (screens) => {
  const flat = (/** @type {string} */ text) =>
    text.replace(/[.\-_]/g, '').toLowerCase()
  const text = flat(screens)
  return (/** @type {string} */ key) => {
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
}

/**
 * Stand-ins sent back once that the files still hold: the agent wrote them again. A
 * symbol counts only as an element's whole text; one beside text ("♡ 1,280") is left.
 *
 * @param {string[]} shown
 * @param {string} screens
 */
const keptStandIns = (shown, screens) => {
  const flatScreens = screens.replace(/\s+/g, ' ')
  return [
    ...shown
      .filter((line) => line.startsWith('css:'))
      .map((line) => line.slice(4))
      .filter((tag) => flatScreens.includes(tag)),
    ...shown
      .filter((line) => line.startsWith('symbol:'))
      .map((line) => line.slice(7))
      .filter((c) =>
        new RegExp(`>\\s*${escapeRegExp(c)}\\s*<`, 'u').test(screens),
      )
      .map((c) => `\`${c}\``),
  ]
}

/**
 * What is left when the agent is about to finish, or undefined: a file whose write was
 * denied and never made, icons match-icon ranked first that no screen renders, and
 * stand-ins sent back that are still there.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 * @param {string} loaded
 */
export async function stopReason(input, stateDir, loaded) {
  const said = `${loaded}-stopped`
  const files = await writtenFiles(input, stateDir)
  if (input.stop_hook_active || files.length === 0 || (await exists(said))) {
    return undefined
  }
  const cwd = input.cwd ?? process.cwd()
  const unwritten = []
  let screens = ''
  for (const [path, record] of files) {
    const now = await readFile(path, 'utf8').catch(() => '')
    // A write to a mistyped path outside the project is no screen left unwritten.
    if (
      path.startsWith(`${cwd}/`) &&
      now === (await readFile(record, 'utf8').catch(() => undefined))
    ) {
      unwritten.push(path)
    }
    // A .ts module registers icons; it does not render them.
    if (!/\.[cm]?ts$/.test(path)) {
      screens += `${now}\n`
    }
  }
  const rendered = renderedIn(screens)
  // A top that barely leads came from a badly cut box (`24/Archive` by 0.005 beside a
  // bookmark); asking for it at the end replaces a right icon with a wrong one.
  const unused =
    screens.trim() === ''
      ? []
      : [
          ...new Map(
            (await readRanked(cwd, stateDir)).map(([box, ...rest]) => [
              box,
              rest,
            ]),
          ),
        ]
          .filter(
            ([, [key, margin]]) => Number(margin) >= 0.02 && !rendered(key),
          )
          .map(([box, [key]]) => [box, key])
  const deferred =
    (await exists(`${loaded}-deferred`)) && screens.trim() !== ''
      ? await leftAtStop(input, stateDir, files, cwd, loaded)
      : undefined
  const kept = keptStandIns(await readShown(loaded), screens)
  if (
    unwritten.length === 0 &&
    unused.length === 0 &&
    deferred === undefined &&
    kept.length === 0
  ) {
    return undefined
  }
  await mark(said)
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
