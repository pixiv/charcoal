/** What a tool call writes, read from its input. */
import { access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { CODE_FILE, SKILL } from './patterns.mjs'

/**
 * @typedef {{ session_id?: string, cwd?: string, hook_event_name?: string, tool_name?: string, tool_input?: Record<string, unknown>, stop_hook_active?: boolean, at_stop?: boolean, prior?: string }} HookInput
 */

// A shell command that writes a code file: a redirect, tee, or in-place sed/perl.
const BASH_CODE_WRITE =
  /(?:>|\btee\b|sed -i[^;|&]*|perl -pi[^;|&]*)\s*['"]?[^\s'";|&]*\.(?:[cm]?[jt]sx?|vue|svelte)\b/

/**
 * The code a tool call would write, or undefined when it writes no code file.
 *
 * @param {HookInput} input
 */
export function writtenCode(input) {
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

/**
 * The code files a tool call would have written.
 *
 * @param {HookInput} input
 */
export function targetFiles(input) {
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
 * Whether the call loads the skill once it has run: the Skill tool, or a read of its
 * SKILL.md (read with Read, or with cat where there is no Skill tool).
 *
 * @param {HookInput} input
 */
export const loadsSkill = (input) => {
  const args = input.tool_input ?? {}
  return (
    (input.tool_name === 'Skill' && String(args.skill ?? '').endsWith(SKILL)) ||
    (input.tool_name === 'Read' &&
      String(args.file_path ?? '').includes(`${SKILL}/SKILL.md`)) ||
    (input.hook_event_name === 'PostToolUse' &&
      input.tool_name === 'Bash' &&
      String(args.command ?? '').includes(`${SKILL}/SKILL.md`))
  )
}

/**
 * Whether a shell command prints this skill's SKILL.md from a path that exists.
 *
 * @param {string} command
 * @param {string} cwd
 */
export async function readsSkill(command, cwd) {
  for (const part of command.split(/;|&&|\|\||\n/)) {
    if (!/\b(?:cat|sed|head|tail|less|more|bat|awk|nl)\b/.test(part)) {
      continue
    }
    for (const [path] of part.matchAll(/[^\s'"|<>()]+\/SKILL\.md/g)) {
      if (
        path.endsWith(`${SKILL}/SKILL.md`) &&
        (await access(resolve(cwd, path)).then(
          () => true,
          () => false,
        ))
      ) {
        return true
      }
    }
  }
  return false
}
