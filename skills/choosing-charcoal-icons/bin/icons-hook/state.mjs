/**
 * The hook's state between calls: whether the skill is loaded, what was sent back, the
 * files as the session first found them, and match-icon's rankings.
 */
import { createHash } from 'node:crypto'
import { constants, mkdirSync } from 'node:fs'
import { access, appendFile, readFile, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { targetFiles } from './tool-input.mjs'

/** @typedef {import('./tool-input.mjs').HookInput} HookInput */

/**
 * The default directory for the hook's state: the user's own cache, closed to other users,
 * so nobody else can plant a ranking or read the copies of files kept for comparison.
 */
export const privateStateDir = () => {
  const dir = join(homedir(), '.cache', 'charcoal-icons')
  mkdirSync(dir, { recursive: true, mode: 0o700 })
  return dir
}

/** @param {string} path */
export const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  )

/** @param {string} dir */
export const writable = (dir) =>
  access(dir, constants.W_OK).then(
    () => true,
    () => false,
  )

/**
 * Writes an empty marker. A failure stays silent; the deny path checks that the
 * directory is writable, so it cannot leave writes blocked for good.
 *
 * @param {string} path
 */
export const mark = (path) => writeFile(path, '').catch(() => undefined)

/**
 * The marker that the skill is loaded in the session. Others hang off it by suffix:
 * `-rechecked` (what was sent back), `-large`, `-deferred` and `-stopped`.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 */
export const loadedFile = (input, stateDir) =>
  join(stateDir, `charcoal-icons-loaded-${input.session_id ?? 'unknown'}`)

/**
 * What was sent back in the session, one entry per line.
 *
 * @param {string} loaded
 */
export const readShown = async (loaded) =>
  (await readFile(`${loaded}-rechecked`, 'utf8').catch(() => '')).split('\n')

/**
 * @param {string} loaded
 * @param {string[]} entries
 */
export const recordShown = (loaded, entries) =>
  appendFile(
    `${loaded}-rechecked`,
    entries.map((line) => `${line}\n`).join(''),
  ).catch(() => undefined)

/** A line match-icon writes: box, the key ranked first, and its lead over the second. */
const RANKED_LINE = /^[\d,@.]+\t[\w./-]+(?:\t[\d.]+)?$/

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
 * The rankings recorded for the project in cwd, as [box, key, margin].
 *
 * @param {string} cwd
 * @param {string} stateDir
 */
export const readRanked = async (cwd, stateDir) =>
  (await readFile(rankedFile(cwd, stateDir), 'utf8').catch(() => ''))
    .split('\n')
    .filter((line) => RANKED_LINE.test(line))
    .map((line) => line.split('\t'))

/**
 * Records that the skill has been loaded. The first time in a session it also clears the
 * project's match-icon ranking: a cell or a re-run reusing the path must not be judged by
 * a ranking from another session.
 *
 * @param {string} loaded
 * @param {string} cwd
 * @param {string} stateDir
 */
export async function markLoaded(loaded, cwd, stateDir) {
  if (!(await exists(loaded))) {
    await rm(rankedFile(cwd, stateDir), { force: true }).catch(() => undefined)
  }
  await mark(loaded)
}

/**
 * The code files with icons the session has tried to write, each with its record.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 */
const filesOf = (input, stateDir) =>
  join(stateDir, `charcoal-icons-files-${input.session_id ?? 'unknown'}`)

/**
 * Those files as `[path, record]` pairs.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 */
export const writtenFiles = async (input, stateDir) =>
  (await readFile(filesOf(input, stateDir), 'utf8').catch(() => ''))
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line) => line.split('\t'))

/**
 * The files this call writes as they were when the session first wrote to them. Icons
 * already there were not chosen in this session: editing near them is not choosing them,
 * and existing UI is not to be migrated for an unrelated change. What the session wrote
 * itself stays checked, because the record is taken before its first write.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 */
export async function priorCode(input, stateDir) {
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
