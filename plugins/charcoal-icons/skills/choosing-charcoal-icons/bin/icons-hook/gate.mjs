/**
 * The gate on a write that renders icons: denied until the skill is loaded, then sent
 * back once for what was not checked against the design.
 */
import { iconUses, rendersIcons } from './patterns.mjs'
import { deny, GATE_REASON } from './reasons.mjs'
import { recheck } from './recheck.mjs'
import { exists, priorCode, writable } from './state.mjs'
import { writtenCode } from './tool-input.mjs'

/** @typedef {import('./tool-input.mjs').HookInput} HookInput */

/**
 * The hook's stdout for a write, or undefined to let it through. At Stop (`at_stop`) the
 * second gate's reason comes back as plain text, to be said about the files on disk.
 *
 * @param {HookInput} input
 * @param {string} stateDir
 * @param {string} loaded
 */
export async function checkWrite(input, stateDir, loaded) {
  const code = writtenCode(input)
  if (code === undefined || !rendersIcons(code)) {
    return undefined
  }
  const prior = input.at_stop
    ? (input.prior ?? '')
    : await priorCode(input, stateDir)
  const priorUses = iconUses(prior)
  if (![...iconUses(code)].some((use) => !priorUses.has(use))) {
    return undefined
  }
  if (await exists(loaded)) {
    const reason = await recheck(input, code, prior, stateDir, loaded)
    if (reason === undefined) {
      return undefined
    }
    return input.at_stop ? reason : deny(reason, input)
  }
  // A deny is only fair while loading the skill can lift it. Where the record cannot be
  // written, every later write would be denied however often the skill is read.
  if (!(await writable(stateDir))) {
    return undefined
  }
  return deny(GATE_REASON, input)
}
