/**
 * Hook for the charcoal plugin: makes an agent load choosing-charcoal-icons before it
 * writes code that renders a Charcoal icon.
 *
 * Agents implementing a design write icon names from memory and never call the skill,
 * whatever its description says. Those names are mostly Icons 1.0, whose glyphs differ
 * from the Icons 2.0 ones current designs are drawn with, so the screen ships the wrong
 * pictures. A write that renders icons is denied until the skill has been loaded in the
 * session; after that every icon name is allowed, 1.0 included, because a design drawn
 * with 1.0 glyphs is matched by 1.0 names.
 *
 * - PreToolUse on Skill, PostToolUse on Read: record that the skill has been loaded.
 * - PreToolUse on a code write (Write / Edit / MultiEdit, a shell redirect into a code
 *   file, or apply_patch): the gate in icons-hook/gate.mjs.
 * - Stop: what is left unfinished, in icons-hook/stop.mjs.
 *
 * The reason is written as facts from the project's tooling, the form the deprecated-API
 * hook found agents act on.
 */
import { realpath } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { checkWrite } from './icons-hook/gate.mjs'
import { loadedFile, markLoaded, privateStateDir } from './icons-hook/state.mjs'
import { stopReason } from './icons-hook/stop.mjs'
import { loadsSkill, readsSkill } from './icons-hook/tool-input.mjs'

export { rendersIcons } from './icons-hook/patterns.mjs'
export { GATE_REASON, recheckReason } from './icons-hook/reasons.mjs'
export { rankedFile } from './icons-hook/state.mjs'

/**
 * The hook's stdout for one event, or undefined to stay silent.
 *
 * @param {import('./icons-hook/tool-input.mjs').HookInput} input
 * @param {{ stateDir?: string }} [options]
 */
export async function respond(input, { stateDir = privateStateDir() } = {}) {
  const loaded = loadedFile(input, stateDir)
  const cwd = input.cwd ?? process.cwd()

  if (loadsSkill(input)) {
    await markLoaded(loaded, cwd, stateDir)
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
    (await readsSkill(String(input.tool_input?.command ?? ''), cwd))
  ) {
    await markLoaded(loaded, cwd, stateDir)
  }
  return checkWrite(input, stateDir, loaded)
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
