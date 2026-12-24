import { test } from 'vitest'
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  GATE_REASON,
  rankedFile,
  recheckReason,
  respond,
  rendersIcons,
} from './icons-hook.mjs'

const state = () => mkdtemp(join(tmpdir(), 'icons-hook-'))
const write = (content, session = 's') => ({
  session_id: session,
  hook_event_name: 'PreToolUse',
  tool_name: 'Write',
  tool_input: { file_path: '/p/src/Screen.tsx', content },
})
const denied = (out) =>
  JSON.parse(out ?? '{}').hookSpecificOutput?.permissionDecision === 'deny'

test('recognises each way of rendering a Charcoal icon', () => {
  assert.ok(rendersIcons('<Icon name="24/Play" />'))
  assert.ok(rendersIcons('<IconButton size="M" icon="24/regular/message" />'))
  assert.ok(rendersIcons('<pixiv-icon name="16/Add">'))
  assert.ok(
    rendersIcons(
      "import { IconAdd } from '@charcoal-ui/icons/react/v2/24/regular/Add.js'",
    ),
  )
  assert.ok(rendersIcons('<i className="icon-v2-add" />'))
  assert.ok(!rendersIcons('<Button>送信</Button>'))
})

test('denies a write that renders icons before the skill is loaded', async () => {
  const stateDir = await state()
  assert.ok(
    denied(await respond(write('<Icon name="24/Play" />'), { stateDir })),
  )
})

test('allows it once the skill has been loaded through the Skill tool', async () => {
  const stateDir = await state()
  await respond(
    {
      session_id: 's',
      hook_event_name: 'PreToolUse',
      tool_name: 'Skill',
      tool_input: { skill: 'charcoal:choosing-charcoal-icons' },
    },
    { stateDir },
  )
  assert.equal(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
    undefined,
  )
})

test('allows it once SKILL.md has been read directly', async () => {
  const stateDir = await state()
  await respond(
    {
      session_id: 's',
      hook_event_name: 'PostToolUse',
      tool_name: 'Read',
      tool_input: { file_path: '/x/skills/choosing-charcoal-icons/SKILL.md' },
    },
    { stateDir },
  )
  assert.equal(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
    undefined,
  )
})

test('leaves writes without icons, non-code files and other sessions alone', async () => {
  const stateDir = await state()
  assert.equal(await respond(write('<Button />'), { stateDir }), undefined)
  assert.equal(
    await respond(
      {
        ...write('<Icon name="24/Play" />'),
        tool_input: {
          file_path: '/p/notes.md',
          content: '<Icon name="24/Play" />',
        },
      },
      { stateDir },
    ),
    undefined,
  )
  await respond(
    {
      session_id: 'a',
      hook_event_name: 'PreToolUse',
      tool_name: 'Skill',
      tool_input: { skill: 'choosing-charcoal-icons' },
    },
    { stateDir },
  )
  assert.ok(
    denied(await respond(write('<Icon name="24/Play" />', 'b'), { stateDir })),
  )
})

test('catches a shell heredoc that writes a component with icons', async () => {
  const stateDir = await state()
  const out = await respond(
    {
      session_id: 's',
      hook_event_name: 'PreToolUse',
      tool_name: 'Bash',
      tool_input: {
        command: 'cat > src/Screen.tsx <<\'EOF\'\n<Icon name="24/Play" />\nEOF',
      },
    },
    { stateDir },
  )
  assert.ok(denied(out))
  assert.equal(
    await respond(
      {
        session_id: 's',
        hook_event_name: 'PreToolUse',
        tool_name: 'Bash',
        tool_input: { command: 'grep -r "24/Play" node_modules' },
      },
      { stateDir },
    ),
    undefined,
  )
})

test('checks Edit new_string and MultiEdit edits', async () => {
  const stateDir = await state()
  assert.ok(
    denied(
      await respond(
        {
          session_id: 's',
          hook_event_name: 'PreToolUse',
          tool_name: 'Edit',
          tool_input: {
            file_path: '/p/src/Screen.tsx',
            old_string: 'x',
            new_string: '<IconButton icon="24/Menu" />',
          },
        },
        { stateDir },
      ),
    ),
  )
  assert.ok(
    denied(
      await respond(
        {
          session_id: 's',
          hook_event_name: 'PreToolUse',
          tool_name: 'MultiEdit',
          tool_input: {
            file_path: '/p/src/Screen.tsx',
            edits: [{ old_string: 'x', new_string: '<Icon name="16/Add" />' }],
          },
        },
        { stateDir },
      ),
    ),
  )
})

test('says the denied write was not applied, so it is issued again after loading', async () => {
  const stateDir = await state()
  const reason = JSON.parse(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
  ).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /not applied/)
  assert.match(reason, /again/)
})

test('treats a hand-drawn icon as rendering one: an inline svg or a lone symbol character', () => {
  assert.ok(
    rendersIcons(
      '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M0 0" /></svg>',
    ),
  )
  assert.ok(rendersIcons('<div style={abs(72, 118, 40, 40, center)}>✕</div>'))
  assert.ok(rendersIcons('<button aria-label="menu"> ☰ </button>'))
  assert.ok(rendersIcons('<span>♡</span>'))
  assert.ok(!rendersIcons('<span>1280×720 の動画</span>'))
  assert.ok(!rendersIcons('<p>★ おすすめ</p>'))
})

// Codex: file edits arrive as apply_patch with the patch text in tool_input.command, and a
// skill is read by running cat on its SKILL.md. Payloads recorded from codex-cli 0.164.
const patch = (body) => ({
  session_id: 's',
  hook_event_name: 'PreToolUse',
  tool_name: 'apply_patch',
  tool_input: { command: `*** Begin Patch\n${body}\n*** End Patch` },
})

test('Codex: denies an apply_patch that adds icons to a code file', async () => {
  const stateDir = await state()
  assert.ok(
    denied(
      await respond(
        patch(
          '*** Add File: src/A.tsx\n+export const A = () => <Icon name="24/Play" />',
        ),
        { stateDir },
      ),
    ),
  )
  assert.ok(
    denied(
      await respond(
        patch(
          '*** Update File: src/B.tsx\n@@\n-old\n+<IconButton icon="24/Menu" />',
        ),
        { stateDir },
      ),
    ),
  )
})

test('Codex: leaves patches without added icons, or to non-code files, alone', async () => {
  const stateDir = await state()
  assert.equal(
    await respond(patch('*** Add File: src/C.ts\n+export const c = 1'), {
      stateDir,
    }),
    undefined,
  )
  assert.equal(
    await respond(patch('*** Add File: notes.md\n+<Icon name="24/Play" />'), {
      stateDir,
    }),
    undefined,
  )
  // Removing an icon line is not rendering one.
  assert.equal(
    await respond(
      patch(
        '*** Update File: src/B.tsx\n@@\n-<Icon name="24/Play" />\n+<span />',
      ),
      { stateDir },
    ),
    undefined,
  )
})

test('Codex: reading SKILL.md through the shell counts as loading the skill', async () => {
  const stateDir = await state()
  await respond(
    {
      session_id: 's',
      hook_event_name: 'PostToolUse',
      tool_name: 'Bash',
      tool_input: {
        command:
          'cat /x/plugins/cache/m/charcoal/0.1.0/skills/choosing-charcoal-icons/SKILL.md',
      },
    },
    { stateDir },
  )
  assert.equal(
    await respond(
      patch('*** Add File: src/A.tsx\n+<Icon name="24/regular/play" />'),
      { stateDir },
    ),
    undefined,
  )
})

test('the reason names a way to load the skill that exists in both harnesses', async () => {
  const stateDir = await state()
  const reason = JSON.parse(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
  ).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /SKILL\.md/)
})

// Review fixes (charcoal-23).

test('never denies when the load record cannot be written, so reading the skill always unblocks', async () => {
  const stateDir = join(await state(), 'missing', 'dir')
  const skill = {
    session_id: 's',
    hook_event_name: 'PreToolUse',
    tool_name: 'Skill',
    tool_input: { skill: 'choosing-charcoal-icons' },
  }
  assert.equal(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
    undefined,
  )
  assert.equal(await respond(skill, { stateDir }), undefined)
  assert.equal(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
    undefined,
  )
})

test('finds an icon key whatever props come before it, arrow functions included', async () => {
  const stateDir = await state()
  assert.ok(
    denied(
      await respond(
        write(
          '<IconButton onClick={() => setOpen(true)} icon="24/Menu" aria-label="menu" />',
        ),
        { stateDir },
      ),
    ),
  )
  assert.ok(
    denied(
      await respond(
        write('<Icon\n  onClick={() => x()}\n  name="24/Play"\n/>'),
        { stateDir },
      ),
    ),
  )
  assert.ok(
    denied(
      await respond(write("const icons = { play: '24/regular/play' }"), {
        stateDir,
      }),
    ),
  )
  assert.equal(
    await respond(write('<p>1280×720 / 24/7 support</p>'), { stateDir }),
    undefined,
  )
})

test('a symbol alone on its own line counts through every write tool', async () => {
  const stateDir = await state()
  const formatted = '<button type="button">\n  ✕\n</button>'
  const at = (tool_name, tool_input) => ({
    session_id: 's',
    hook_event_name: 'PreToolUse',
    tool_name,
    tool_input: { file_path: '/p/src/Screen.tsx', ...tool_input },
  })
  assert.ok(
    denied(await respond(at('Write', { content: formatted }), { stateDir })),
  )
  assert.ok(
    denied(
      await respond(at('Edit', { old_string: 'x', new_string: formatted }), {
        stateDir,
      }),
    ),
  )
  assert.ok(
    denied(
      await respond(
        at('MultiEdit', {
          edits: [{ old_string: 'x', new_string: formatted }],
        }),
        { stateDir },
      ),
    ),
  )
})

// Codex reads the skill once denied, then re-issues the blocked write unchanged: the
// reason has to say the names are chosen again, by the skill's steps, before writing.
test('the reason asks for the icon names to be chosen again, not the same write re-issued', async () => {
  const stateDir = await state()
  const reason = JSON.parse(
    await respond(write('<Icon name="24/Play" />'), { stateDir }),
  ).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /choose each icon name again/)
  assert.doesNotMatch(reason, /whole write has to be issued again/)
})

// Second gate. Codex loads the skill when denied, then re-issues the names it first
// thought of. A write that still uses an Icons 1.0 name whose Icons 2.0 namesake exists
// is denied once more, naming the outlined namesake to compare against the design.
import { mkdir, writeFile as writeFixture } from 'node:fs/promises'

const project = async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'icons-project-'))
  const v2 = join(cwd, 'node_modules/@charcoal-ui/icon-files/v2/svg/24/regular')
  await mkdir(v2, { recursive: true })
  for (const name of ['play', 'upload', 'share.ios', 'x', 'heart', 'bookmark'])
    await writeFixture(join(v2, `${name}.svg`), '<svg/>')
  return cwd
}
const loadedState = async () => {
  const stateDir = await state()
  await respond(
    {
      session_id: 's',
      hook_event_name: 'PreToolUse',
      tool_name: 'Skill',
      tool_input: { skill: 'choosing-charcoal-icons' },
    },
    { stateDir },
  )
  return stateDir
}
const writeIn = (cwd, content) => ({ ...write(content), cwd })

test('after loading, a 1.0 name with a 2.0 namesake is denied once, naming the namesake', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    '<Icon name="24/Play" /><Icon name="24/ShareIos" /><Icon name="24/Add" />'
  const out = await respond(writeIn(cwd, content), { stateDir })
  assert.ok(denied(out))
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /`24\/Play` → `24\/regular\/play`/)
  assert.match(reason, /`24\/ShareIos` → `24\/regular\/share\.ios`/)
  assert.match(reason, /where it is drawn as an outline, use the 2\.0 key/)
  assert.match(reason, /- `24\/Add`$/m)
  // Issued again unchanged, the write goes through: a filled design is matched by 1.0.
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

// Choosing by purpose goes wrong without a namesake too (a role-named frame in the spec
// picks the glyph), so every key is checked once against the design, whatever its
// generation, and the reason never suggests which key to pick.
test('after loading, every key not yet checked is denied once, without favouring a generation', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const out = await respond(
    writeIn(
      cwd,
      '<IconButton icon="24/Close" /><Icon name="24/regular/play" />',
    ),
    { stateDir },
  )
  assert.ok(denied(out))
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /- `24\/Close`$/m)
  assert.match(reason, /- `24\/regular\/play`$/m)
  assert.doesNotMatch(reason, /whichever generation/)
  assert.match(reason, /design-spec\.md/)
  assert.equal(
    await respond(
      writeIn(
        cwd,
        '<IconButton icon="24/Close" /><Icon name="24/regular/play" />',
      ),
      { stateDir },
    ),
    undefined,
  )
})

test('the second gate stays silent without the icon files or a writable state', async () => {
  const stateDir = await loadedState()
  assert.equal(
    await respond(writeIn(await state(), '<Icon name="24/Play" />'), {
      stateDir,
    }),
    undefined,
  )
})

test('after loading, a hand-drawn svg is denied once, pointing at the 2.0 regular set', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    '<button><svg viewBox="0 0 24 24"><path d="M12 20 4 12" /></svg></button>'
  const out = await respond(writeIn(cwd, content), { stateDir })
  assert.ok(denied(out))
  assert.match(
    JSON.parse(out).hookSpecificOutput.permissionDecisionReason,
    /icon-files\/v2\/svg\/24\/regular/,
  )
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

test('a hand-drawn svg passes when the project has no Icons 2.0 files to offer', async () => {
  const stateDir = await loadedState()
  assert.equal(
    await respond(writeIn(await state(), '<svg viewBox="0 0 24 24" />'), {
      stateDir,
    }),
    undefined,
  )
})

test('a namesake first written after the second gate is denied once more; one already shown passes', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  assert.ok(
    denied(
      await respond(writeIn(cwd, '<Icon name="24/Play" />'), { stateDir }),
    ),
  )
  assert.equal(
    await respond(writeIn(cwd, '<Icon name="24/Play" />'), { stateDir }),
    undefined,
  )
  const later = await respond(
    writeIn(cwd, '<Icon name="24/Play" /><IconButton icon="24/Upload" />'),
    { stateDir },
  )
  assert.ok(denied(later))
  const reason = JSON.parse(later).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /24\/Upload/)
  assert.doesNotMatch(reason, /24\/Play/)
  assert.equal(
    await respond(writeIn(cwd, '<IconButton icon="24/Upload" />'), {
      stateDir,
    }),
    undefined,
  )
})

// Agents skip comparing glyphs by eye and pick by name or purpose; the skill ships a
// script that ranks the installed icons against the design, and every deny points at it.
test('both gates point at the bundled match-icon script', async () => {
  assert.match(GATE_REASON, /match-icon\.mjs"? design\.png/)
  assert.match(
    recheckReason({ pairs: [], others: ['`24/Notification`'] }),
    /match-icon\.mjs"? design\.png/,
  )
})

// An agent denied mid-task went on to patch the file it believed it had written, leaving
// the scaffold in place. Every deny opens by saying which file is unchanged.
test('a deny opens by naming the file the write left unchanged', async () => {
  const out = await respond(write('<Icon name="24/Play" />'), {
    stateDir: await state(),
  })
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(
    reason.split('\n')[0],
    /^NOT WRITTEN: .*src\/Screen\.tsx.* is unchanged/,
  )
  const bash = await respond(
    {
      ...write(''),
      tool_name: 'Bash',
      tool_input: {
        command: 'cat > src/Screen.tsx <<\'EOF\'\n<Icon name="24/Play" />\nEOF',
      },
    },
    { stateDir: await state() },
  )
  assert.match(
    JSON.parse(bash).hookSpecificOutput.permissionDecisionReason.split('\n')[0],
    /^NOT WRITTEN: .*src\/Screen\.tsx/,
  )
})

// Agents also stand icons in with CSS-drawn empty elements or symbol characters, named
// after the icon they replace. Where Icons 2.0 has an icon of that name, it is named.
test('after loading, an icon drawn with CSS or a symbol is sent back once, naming the Charcoal icon', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    '<Icon name="24/regular/play" /><button><i className="heart"/>1,280</button><span className="bookmark" aria-hidden="true" /><span className="label">x</span>'
  const out = await respond(writeIn(cwd, content), { stateDir })
  assert.ok(denied(out))
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /`heart` → `24\/regular\/heart`/)
  assert.match(reason, /`bookmark` → `24\/regular\/bookmark`/)
  assert.doesNotMatch(reason, /`label`/)
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

// An agent ran match-icon, was shown the outlined key first, and still wrote the 1.0
// name. The script records what it ranked first; a written key that disagrees with it
// is sent back once, naming the ranked key.
test('a key the match-icon ranking disagrees with is sent back once, naming what was ranked first', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  await writeFixture(
    rankedFile(cwd, stateDir),
    '618,282,44,44\t24/regular/upload\n1144,16,40,40\t24/regular/message\n',
  )
  // The first write shows every key once; ranking disagreements are checked after that.
  await respond(writeIn(cwd, '<Icon name="24/regular/search" />'), { stateDir })
  const out = await respond(
    writeIn(
      cwd,
      '<Icon name="24/regular/search" /><Icon name="24/Upload" /><IconButton icon="24/regular/message" aria-label="通知" />',
    ),
    { stateDir },
  )
  assert.ok(denied(out))
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /618,282,44,44: `24\/regular\/upload`/)
  assert.match(reason, /- `24\/Upload`/)
  const section = reason
    .split('another generation:')[1]
    .split('\n')
    .slice(1)
    .filter((l) => l.startsWith('- '))
  assert.deepEqual(section, ['- `24/Upload` → ranked `24/regular/upload`'])
  assert.equal(
    await respond(writeIn(cwd, '<Icon name="24/Upload" />'), { stateDir }),
    undefined,
  )
})

// Benchmark cells and re-runs reuse a project path: a ranking left by an earlier session
// must not judge this one.
test('loading the skill for the first time in a session clears an earlier ranking', async () => {
  const stateDir = await state()
  const cwd = await project()
  await writeFixture(rankedFile(cwd, stateDir), '1,1,24,24\t24/regular/x\n')
  await respond(
    {
      session_id: 'new',
      cwd,
      hook_event_name: 'PreToolUse',
      tool_name: 'Skill',
      tool_input: { skill: 'choosing-charcoal-icons' },
    },
    { stateDir },
  )
  await assert.rejects(readFile(rankedFile(cwd, stateDir), 'utf8'))
})

// A spec saying "heart — not in Charcoal; build it" sends agents to hand-draw an <svg>,
// keeping the icon's name in a component or a string. Those names are matched against
// Icons 2.0, so the hand-drawn reason names the Charcoal icon to compare first.
test('a hand-drawn svg named after an Icons 2.0 icon is sent back naming that icon', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    "const Glyph = ({ type }: { type: 'heart' | 'bookmark' }) => <svg viewBox=\"0 0 24 24\"><path d={type === 'heart' ? 'M1' : 'M2'} /></svg>\nfunction Play() { return <svg /> }\nconst label = 'title'"
  const out = await respond(writeIn(cwd, content), { stateDir })
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /`heart` → `24\/regular\/heart`/)
  assert.match(reason, /`bookmark` → `24\/regular\/bookmark`/)
  assert.match(reason, /`Play` → `24\/regular\/play`/)
  assert.doesNotMatch(reason, /`title`/)
})

// A symbol leading a button's label stands in for an icon too ("♡ 1,280", "▢ 保存").
test('after loading, symbols leading or ending an element text are sent back once', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    '<Icon name="24/regular/play" /><button className="pill">♡　1,280</button><button>▢　保存</button><p>1280×720 →</p>'
  const out = await respond(writeIn(cwd, content), { stateDir })
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /symbol characters? .*`♡`.*`▢`/)
  assert.doesNotMatch(reason, /`×`/)
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

// An icon-only button needs an accessible name; agents leave it out or use title alone.
test('icon-only buttons without aria-label are sent back once', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content = [
    '<IconButton icon="24/Close" size="M" />',
    '<IconButton icon="24/Close" title="閉じる" />',
    '<IconButton icon="24/regular/play" aria-label="再生" />',
    '<button type="button"><Icon name="24/regular/heart" /></button>',
    '<button aria-label="保存"><Icon name="24/regular/bookmark" /></button>',
    '<button><Icon name="24/regular/share.ios" />共有</button>',
  ].join('\n')
  const out = await respond(writeIn(cwd, content), { stateDir })
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /accessible name/)
  const lines = reason.split('\n').filter((l) => l.startsWith('- <'))
  assert.deepEqual(lines, [
    '- <IconButton icon="24/Close" size="M" />',
    '- <IconButton icon="24/Close" title="閉じる" />',
    '- <button type="button"><Icon name="24/regular/heart" /></button>',
  ])
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

// A key whose box was never run is not a disagreement: blocking a correct `24/Close`
// for that made an agent give up and write a stub.
test('only a ranked icon written in another generation counts as a disagreement', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  await writeFixture(
    rankedFile(cwd, stateDir),
    '400,62,24,24\t24/regular/scissors\n44,24,24,24\t24/regular/play\n',
  )
  // `24/Close` was never compared, so it is named once like any new key.
  await respond(
    writeIn(cwd, '<IconButton icon="24/Close" aria-label="閉じる" />'),
    { stateDir },
  )
  assert.equal(
    await respond(
      writeIn(
        cwd,
        '<IconButton icon="24/Close" aria-label="閉じる" /><Icon name="24/regular/scissors" />',
      ),
      { stateDir },
    ),
    undefined,
  )
  const out = await respond(writeIn(cwd, '<Icon name="24/Play" />'), {
    stateDir,
  })
  assert.match(
    JSON.parse(out).hookSpecificOutput.permissionDecisionReason,
    /another generation:\n- `24\/Play` → ranked `24\/regular\/play`/,
  )
})

// A 2.0 key the script ranked nothing first for is sent back (bell where it ranked
// message); a 1.0 key whose box was not run is left alone.
test('a 2.0 key not ranked first is a disagreement; an unranked 1.0 key is not', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  await writeFixture(
    rankedFile(cwd, stateDir),
    '1152,24,24,24\t24/regular/message\n',
  )
  const out = await respond(
    writeIn(
      cwd,
      '<IconButton icon="24/Close" aria-label="閉じる" /><IconButton icon="24/regular/bell" aria-label="通知" />',
    ),
    { stateDir },
  )
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /not ranked first[^\n]*:\n- `24\/regular\/bell`\n/)
  assert.doesNotMatch(
    reason.split('ranked these keys first')[1],
    /- `24\/Close`/,
  )
})

// Strings in an svg component that are not what it switches on are not icon names.
test('hand-drawn svg names come from the component name, compared values, unions and path keys only', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    "function Swatch({ c }) { const m = { x: 1 }; return <svg data-k='color'><rect fill='x' /></svg> }\nconst Glyph = ({ kind }: { kind: 'heart' | 'bookmark' }) => <svg><path d={kind === 'heart' ? 'M1' : 'M2'} /></svg>\nconst P = () => { const d = { share: 'M3 4' }; return <svg><path d={d.share} /></svg> }"
  const reason = JSON.parse(await respond(writeIn(cwd, content), { stateDir }))
    .hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /`heart` → /)
  assert.match(reason, /`bookmark` → /)
  assert.doesNotMatch(reason, /`x` → |`color` → /)
})

test('a size and generation with no icon name is not a key', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  assert.equal(
    await respond(
      writeIn(cwd, '<Icon name={`24/regular/${name}`} aria-hidden />'),
      { stateDir },
    ),
    undefined,
  )
})

// A component that returns a shared <svg> wrapper draws by hand too.
test('a component returning an svg wrapper component is read as hand-drawn', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    'const Svg = ({ children }) => <svg viewBox="0 0 24 24">{children}</svg>\nconst Heart = () => <Svg><path d="M1" /></Svg>\nconst Label = () => <span>x</span>'
  const reason = JSON.parse(await respond(writeIn(cwd, content), { stateDir }))
    .hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /`Heart` → `24\/regular\/heart`/)
})

// The stand-in was named once and kept, though the script ranked the Charcoal icon first.
test('a stand-in for an icon the script ranked first is sent back once more, citing the ranking', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content =
    "function DrawingIcon({ type }: { type: 'heart' | 'bookmark' }) { return <svg><path d={type === 'heart' ? 'M1' : 'M2'} /></svg> }"
  assert.ok(await respond(writeIn(cwd, content), { stateDir }))
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
  await writeFixture(
    rankedFile(cwd, stateDir),
    '527,649,24,24\t24/regular/heart\n',
  )
  const out = await respond(writeIn(cwd, content), { stateDir })
  assert.match(
    JSON.parse(out).hookSpecificOutput.permissionDecisionReason,
    /527,649,24,24: `24\/regular\/heart`[\s\S]*draws by hand[^\n]*:\n- `heart` → ranked `24\/regular\/heart`/,
  )
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

// Outside a fresh screen, a file already holds icons the session did not choose: editing
// it near them is not choosing them, and the skill says not to migrate existing UI.
const existing = async (cwd, content) => {
  const file = join(cwd, 'src/Modal.tsx')
  await mkdir(join(cwd, 'src'), { recursive: true })
  await writeFixture(file, content)
  return file
}
const writeFile_ = (cwd, file, content) => ({
  session_id: 's',
  cwd,
  hook_event_name: 'PreToolUse',
  tool_name: 'Write',
  tool_input: { file_path: file, content },
})

test('icons already in a file before the session are not checked again', async () => {
  const cwd = await project()
  const before =
    '<IconButton icon="24/Close" title="close" /><Icon name="24/Play" /><svg><path d="M1" /></svg>'
  const file = await existing(cwd, before)
  const stateDir = await state()
  assert.equal(
    await respond(writeFile_(cwd, file, before + '<p>new text</p>'), {
      stateDir,
    }),
    undefined,
  )
  const loaded = await loadedState()
  assert.equal(
    await respond(writeFile_(cwd, file, before + '<p>new text</p>'), {
      stateDir: loaded,
    }),
    undefined,
  )
  assert.equal(
    await respond(
      {
        session_id: 's',
        cwd,
        hook_event_name: 'PreToolUse',
        tool_name: 'Edit',
        tool_input: {
          file_path: file,
          old_string: 'x',
          new_string: '<Icon name="24/Play" />',
        },
      },
      { stateDir: loaded },
    ),
    undefined,
  )
})

test('an icon added to an existing file is still checked', async () => {
  const cwd = await project()
  const file = await existing(cwd, '<Icon name="24/Play" />')
  const stateDir = await state()
  assert.ok(
    denied(
      await respond(
        writeFile_(cwd, file, '<Icon name="24/Play" /><Icon name="24/Add" />'),
        { stateDir },
      ),
    ),
  )
  const loaded = await loadedState()
  const reason = JSON.parse(
    await respond(
      writeFile_(cwd, file, '<Icon name="24/Play" /><Icon name="24/Add" />'),
      { stateDir: loaded },
    ),
  ).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /`24\/Add`/)
  assert.doesNotMatch(reason, /`24\/Play`/)
})

test('what the session itself wrote stays checked after the file changes on disk', async () => {
  const cwd = await project()
  const file = join(cwd, 'src/New.tsx')
  const stateDir = await loadedState()
  const content = '<Icon name="24/Play" />'
  assert.ok(denied(await respond(writeFile_(cwd, file, content), { stateDir })))
  await existing(cwd, '')
  await writeFixture(file, content)
  await writeFixture(rankedFile(cwd, stateDir), '1,1,24,24\t24/regular/play\n')
  assert.ok(denied(await respond(writeFile_(cwd, file, content), { stateDir })))
})

test('a hidden icon button, or one whose name comes through spread props, is not unnamed', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const out = await respond(
    writeIn(
      cwd,
      '<IconButton icon="24/regular/play" aria-hidden disabled /><IconButton icon="24/regular/play" {...props} /><IconButton icon="24/regular/play" />',
    ),
    { stateDir },
  )
  const lines = JSON.parse(out)
    .hookSpecificOutput.permissionDecisionReason.split('\n')
    .filter((l) => l.startsWith('- <'))
  assert.deepEqual(lines, ['- <IconButton icon="24/regular/play" />'])
})

// One Codex session read SKILL.md and no PostToolUse was recorded; every write after it
// was denied as if the skill were unread.
test('reading SKILL.md in a shell is recorded before the command runs', async () => {
  const stateDir = await state()
  const cwd = await project()
  await mkdir(join(cwd, 'choosing-charcoal-icons'), { recursive: true })
  const skill = join(cwd, 'choosing-charcoal-icons/SKILL.md')
  await writeFixture(skill, '# skill')
  const bash = (command, event = 'PreToolUse') => ({
    session_id: 's',
    cwd,
    hook_event_name: event,
    tool_name: 'Bash',
    tool_input: { command },
  })
  // A path that is not there reads nothing.
  await respond(bash(`cat ${cwd}/missing/choosing-charcoal-icons/SKILL.md`), {
    stateDir,
  })
  assert.ok(
    denied(
      await respond(writeIn(cwd, '<Icon name="24/regular/play" />'), {
        stateDir,
      }),
    ),
  )
  // Nor does naming it without reading it.
  await respond(bash(`ls ${skill}`), { stateDir })
  assert.ok(
    denied(
      await respond(writeIn(cwd, '<Icon name="24/regular/play" />'), {
        stateDir,
      }),
    ),
  )
  // The same command ranks icons; recording the read afterwards must not clear that.
  await writeFixture(rankedFile(cwd, stateDir), '9,9,9,9\t24/regular/x\n')
  const command = `sed -n '1,320p' "${skill}"; node match-icon.mjs design.png 1,1,24,24`
  assert.equal(await respond(bash(command), { stateDir }), undefined)
  await writeFixture(rankedFile(cwd, stateDir), '1,1,24,24\t24/regular/play\n')
  await respond(bash(command, 'PostToolUse'), { stateDir })
  assert.equal(
    await respond(writeIn(cwd, '<Icon name="24/regular/play" aria-hidden />'), {
      stateDir,
    }),
    undefined,
  )
})

// Codex reported a screen as implemented while its only write had been denied.
const stop = (cwd, extra = {}) => ({
  session_id: 's',
  cwd,
  hook_event_name: 'Stop',
  ...extra,
})
test('stopping with a denied file never written is sent back once', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, 'placeholder')
  assert.ok(
    denied(
      await respond(writeFile_(cwd, file, '<Icon name="24/Play" />'), {
        stateDir,
      }),
    ),
  )
  const out = JSON.parse(await respond(stop(cwd), { stateDir }))
  assert.equal(out.decision, 'block')
  assert.match(out.reason, /src\/Modal\.tsx/)
  assert.equal(
    await respond(stop(cwd, { stop_hook_active: true }), { stateDir }),
    undefined,
  )
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

test('stopping once the denied file has been written is allowed', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, 'placeholder')
  await respond(writeFile_(cwd, file, '<Icon name="24/Play" />'), { stateDir })
  await writeFixture(file, '<Icon name="24/Play" />')
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
  assert.equal(await respond(stop(cwd), { stateDir: await state() }), undefined)
})

// The script ranked message and heart; the screen shipped 24/Notification and a CSS heart.
test('stopping with an icon ranked first that no screen renders is sent back once', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  const ts = join(cwd, 'src/register-icons.ts')
  await respond(
    writeFile_(cwd, file, '<Icon name="24/regular/play" aria-hidden />'),
    { stateDir },
  )
  await respond(writeFile_(cwd, ts, "const a = '24/regular/heart'"), {
    stateDir,
  })
  // Registered but not rendered; another size of the same icon, and an import, do render.
  await writeFixture(ts, "const a = '24/regular/heart'")
  await writeFixture(
    file,
    'import { X } from \'@charcoal-ui/icons/react/v2/24/regular/ShareIos\'\n<Icon name="16/regular/play" />',
  )
  await writeFixture(
    rankedFile(cwd, stateDir),
    '1,1,9,9\t24/regular/heart\t0.140\n2,2,9,9\t24/regular/play\t0.116\n3,3,9,9\t24/regular/share.ios\t0.130\n',
  )
  const out = JSON.parse(await respond(stop(cwd), { stateDir }))
  assert.match(out.reason, /1,1,9,9: `24\/regular\/heart`/)
  assert.match(out.reason, /IconButton.*aria-label/)
  assert.doesNotMatch(out.reason, /regular\/play|share\.ios/)
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

test('a key put together from a template and a quoted name counts as rendered', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  await respond(
    writeFile_(cwd, file, '<Icon name="24/regular/play" aria-hidden />'),
    { stateDir },
  )
  await writeFixture(
    file,
    '<Pill icon="share.ios" /><Icon name={`24/regular/${icon}`} />',
  )
  await writeFixture(
    rankedFile(cwd, stateDir),
    '1,1,9,9\t24/regular/heart\t0.100\n3,3,9,9\t24/regular/share.ios\t0.100\n',
  )
  const out = JSON.parse(await respond(stop(cwd), { stateDir }))
  assert.match(out.reason, /heart/)
  assert.doesNotMatch(out.reason, /share\.ios/)
})

// Archive led by 0.005 on a box cut beside the bookmark; the agent swapped its icon for it.
test('stopping with an unrendered key that barely led its ranking is allowed', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  await respond(
    writeFile_(cwd, file, '<Icon name="24/solid/bookmark" aria-hidden />'),
    { stateDir },
  )
  await writeFixture(file, '<Icon name="24/solid/bookmark" />')
  await writeFixture(rankedFile(cwd, stateDir), '1,1,9,9\t24/Archive\t0.005\n')
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

// A write to a mistyped sibling of the project was counted as the screen left unwritten.
test('stopping with a blocked write outside the project is allowed', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  await respond(
    writeFile_(cwd, `${cwd}-typo/src/Screen.tsx`, '<Icon name="24/Play" />'),
    { stateDir },
  )
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

// Claude looked a key up in the package beside writing a registration; the library file
// was named as not written and, at the end, as a screen to write.
test('a library file only searched beside a write is not one of its targets', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const command =
    'cat > src/a.tsx <<\'EOF\'\n<Icon name="24/Play" />\nEOF\ngrep -o \'"16/regular/search"\' node_modules/@charcoal-ui/icon-files/v2/src/index.d.ts | head -1'
  const out = await respond(
    {
      session_id: 's',
      cwd,
      hook_event_name: 'PreToolUse',
      tool_name: 'Bash',
      tool_input: { command },
    },
    { stateDir },
  )
  assert.ok(denied(out))
  assert.doesNotMatch(out, /index\.d\.ts|regular\/search/)
  const end = await respond(stop(cwd), { stateDir })
  assert.doesNotMatch(end ?? '', /index\.d\.ts/)
})

// Each blocked whole-screen write came back shorter; the third shipped a screen of 5 KB.
test('after one recheck, a large write is let through and its icons are asked for at the end', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  const pad = `<p>${'あ'.repeat(2500)}</p>`
  const first = `<Icon name="24/regular/play" aria-hidden />${pad}`
  assert.ok(denied(await respond(writeFile_(cwd, file, first), { stateDir })))
  const second = `${first}<button>♡ 1,280</button><IconButton icon="24/regular/play" />`
  assert.equal(
    await respond(writeFile_(cwd, file, second), { stateDir }),
    undefined,
  )
  await writeFixture(file, second)
  const { reason } = JSON.parse(await respond(stop(cwd), { stateDir }))
  assert.match(reason, /`♡`/)
  assert.match(reason, /accessible name/)
  assert.doesNotMatch(reason, /NOT WRITTEN|not applied|whole file again/)
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

test('a small write is still sent back after one recheck, and nothing deferred stops nothing', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  assert.ok(
    denied(
      await respond(
        writeFile_(cwd, file, '<Icon name="24/regular/play" aria-hidden />'),
        { stateDir },
      ),
    ),
  )
  assert.ok(
    denied(
      await respond(
        writeFile_(
          cwd,
          file,
          '<Icon name="24/regular/heart" aria-hidden /><button>♡ 1,280</button>',
        ),
        { stateDir },
      ),
    ),
  )
  await writeFixture(file, '<button>♡ 1,280</button>')
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

test('an imported icon alone in a button, or a close icon alone in a div, is an unnamed control', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const head =
    "import { IconClose24 } from '@charcoal-ui/icons/react/v1/index.js'\n"
  const bad = `${head}<button className="c"><IconHeart/></button><div className="round"><IconClose24/></div>`
  const reason = JSON.parse(await respond(writeIn(cwd, bad), { stateDir }))
    .hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /<button className="c">/)
  assert.match(reason, /<div className="round">/)
  const ok = `${head}<button aria-label="閉じる"><IconClose24/></button><div className="r" aria-hidden="true"><IconClose24/></div><div><IconCommentOutline24/></div><button><IconHeart/> 1,280</button>`
  const out = await respond(writeIn(cwd, ok), { stateDir: await loadedState() })
  assert.doesNotMatch(out ?? '', /accessible name/)
})

// `24/regular/color-sets` was read as `24/regular/color`, which no ranking held.
test('a ranked key with a hyphen, or the ranked icon at another size, is compared already', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  await writeFixture(
    rankedFile(cwd, stateDir),
    '1,1,9,9\t24/regular/color-sets\t0.198\n2,2,9,9\t24/Search\t0.099\n',
  )
  const content =
    '<Icon name="24/regular/color-sets" /><Icon name="16/Search" />'
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
  const other = await respond(
    writeIn(cwd, '<Icon name="24/regular/line-spacing" />'),
    { stateDir },
  )
  assert.match(other, /`24\/regular\/line-spacing`/)
})

// r44: on pages never used for tuning, four screens drew every icon as a symbol character
// the old fixed list did not hold (✉ ♟ ⌕ ▦ ▪), so the skill was never loaded.
test('an element whose whole text is symbol characters renders an icon', () => {
  assert.ok(rendersIcons('<span>✉</span>'))
  assert.ok(rendersIcons('<span className="bell">♟<b>7</b></span>'))
  assert.ok(rendersIcons('<span className="grid">▪▪<br />▪▪</span>'))
  assert.ok(
    rendersIcons('<div className="search"><span>⌕</span>作品を検索</div>'),
  )
  assert.ok(rendersIcons('<span className="grid-icon">▦</span>'))
  assert.ok(rendersIcons('<button>×</button>'))
  assert.ok(rendersIcons('<span>＋</span>'))
  // Text with a symbol at its edge, a measurement, and marks used as text are not icons.
  assert.ok(!rendersIcons('<p>★ おすすめ</p>'))
  assert.ok(!rendersIcons('<Button>作品を投稿 ⌄</Button>'))
  assert.ok(!rendersIcons('<small>© pixiv</small>'))
  assert.ok(!rendersIcons('<small>©</small>'))
  assert.ok(!rendersIcons('<span>25°</span>'))
  assert.ok(!rendersIcons('<span>°</span>'))
  assert.ok(!rendersIcons('<span>™</span>'))
  assert.ok(!rendersIcons('<span>1280×720 の動画</span>'))
  assert.ok(!rendersIcons('<span>|</span><span>·</span><span>…</span>'))
})

test('a symbol-only write is denied before loading, and sent back once after it', async () => {
  const content =
    '<header><span>✉</span><span className="bell">♟<b>7</b></span><span>▦</span></header>'
  assert.ok(denied(await respond(write(content), { stateDir: await state() })))
  const stateDir = await loadedState()
  const cwd = await project()
  const out = await respond(writeIn(cwd, content), { stateDir })
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /symbol characters? .*`✉`.*`♟`.*`▦`/)
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

test('stopping with a denied symbol-only file never written is sent back once', async () => {
  const stateDir = await state()
  const cwd = await project()
  const file = await existing(cwd, 'placeholder')
  assert.ok(
    denied(
      await respond(writeFile_(cwd, file, '<span>✉</span>'), { stateDir }),
    ),
  )
  const out = JSON.parse(await respond(stop(cwd), { stateDir }))
  assert.equal(out.decision, 'block')
  assert.match(out.reason, /src\/Modal\.tsx/)
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

// r45: denied for symbols, a screen moved to CSS: bare empty elements stacked into a
// hamburger, a 3×3 grid or three dots. A .map of swatches or bars is not one.
test('after loading, an element of bare empty elements is sent back once as a hand-drawn icon', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const content = [
    '<Icon name="24/regular/play" aria-hidden />',
    '<span className="hamb"><i/><i/><i/></span>',
    '<button className="more" aria-label="その他"><span /><span /><span /></button>',
    '<div className="swatches">{colors.map((c) => <i key={c} style={{ background: c }} />)}</div>',
    '<div className="avatar"><span className="ear" /><span className="face" /></div>',
    '<div className="progress"><i/></div>',
  ].join('\n')
  const out = await respond(writeIn(cwd, content), { stateDir })
  const reason = JSON.parse(out).hookSpecificOutput.permissionDecisionReason
  assert.match(reason, /empty elements/)
  assert.match(reason, /<span className="hamb"><i\/><i\/><i\/><\/span>/)
  assert.match(reason, /<span \/><span \/><span \/>/)
  assert.doesNotMatch(reason, /swatches|avatar|progress/)
  assert.equal(await respond(writeIn(cwd, content), { stateDir }), undefined)
})

test('bare empty elements stacked side by side render an icon; swatches, avatars and bars do not', () => {
  assert.ok(
    rendersIcons(
      '<header><span className="hamb"><i/><i/><i/></span><div className="logo">pixiv</div></header>',
    ),
  )
  assert.ok(
    rendersIcons(
      '<span className="grid-icon">\n  <i />\n  <i />\n  <i />\n</span>',
    ),
  )
  assert.ok(
    !rendersIcons(
      '<div className="swatches">{colors.map((c) => <i key={c} style={{ background: c }} />)}</div>',
    ),
  )
  assert.ok(
    !rendersIcons(
      '<div className="avatar"><span className="ear" /><span className="face" /></div>',
    ),
  )
  assert.ok(!rendersIcons('<div className="progress"><i/></div>'))
})

// r46: sent back once for a CSS hamburger, grid and a ● profile, Codex wrote the same
// screen again, which passed, and reported the work as done.
test('stopping with sent-back symbols or CSS-drawn icons still in the files is sent back once', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  const content =
    '<Icon name="24/regular/play" aria-hidden /><button className="hamburger" aria-label="メニュー"><i /><i /><i /></button><span className="profile">●</span>'
  assert.ok(denied(await respond(writeFile_(cwd, file, content), { stateDir })))
  assert.equal(
    await respond(writeFile_(cwd, file, content), { stateDir }),
    undefined,
  )
  await writeFixture(file, content)
  const out = JSON.parse(await respond(stop(cwd), { stateDir }))
  assert.equal(out.decision, 'block')
  assert.match(
    out.reason,
    /<button className="hamburger" aria-label="メニュー"><i \/><i \/><i \/><\/button>/,
  )
  assert.match(out.reason, /`●`/)
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})

test('stopping once sent-back stand-ins are replaced by Charcoal icons is allowed', async () => {
  const stateDir = await loadedState()
  const cwd = await project()
  const file = await existing(cwd, '')
  const content =
    '<Icon name="24/regular/play" aria-hidden /><button className="hamburger" aria-label="メニュー"><i /><i /><i /></button>'
  await respond(writeFile_(cwd, file, content), { stateDir })
  await writeFixture(
    file,
    '<Icon name="24/regular/play" aria-hidden /><IconButton icon="24/Menu" aria-label="メニュー" />',
  )
  assert.equal(await respond(stop(cwd), { stateDir }), undefined)
})
