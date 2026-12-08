#!/usr/bin/env node
/**
 * Builds the Claude Code plugins under plugins/ and the marketplace that lists them from
 * the skills in this directory, which stay the one source (`npx skills` reads them here).
 *
 * usage: node skills/build-plugins.mjs           rebuilds plugins/ and .claude-plugin/marketplace.json
 *        node skills/build-plugins.mjs --check   exits 1 and names the files when they are stale
 *
 * Each plugin's version is `BASE_VERSION-g<hash of its files>`, so an installed copy sees
 * every change without a hand-made bump.
 */
import { createHash } from 'node:crypto'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const SKILLS = import.meta.dirname
export const ROOT = resolve(SKILLS, '..')
const MARKETPLACE = '.claude-plugin/marketplace.json'
const MANIFEST = '.claude-plugin/plugin.json'
const HOOKS = 'hooks/hooks.json'
/** The hand-set part of each plugin's version; the build appends `-g<content hash>`. */
const BASE_VERSION = '0.1.0'
const REPOSITORY = 'https://github.com/pixiv/charcoal'

/**
 * @typedef {{ matcher?: string, script: string }} HookEntry
 * @typedef {{ [event: string]: HookEntry[] }} SkillHooks
 * @typedef {{ name: string, description: string, keywords: string[], skills: string[], category?: string }} Plugin
 * @typedef {{ plugin: string, skill: string, reason: string }} AllowedReference
 */

/** The hooks a skill ships, by event. `script` is relative to the skill's directory. */
/** @type {{ [skill: string]: SkillHooks }} */
const SKILL_HOOKS = {
  'avoiding-deprecated-charcoal-apis': {
    PostToolUse: [
      { matcher: 'Read|Bash|Grep', script: 'bin/deprecated-hook.mjs' },
    ],
    PreToolUse: [
      {
        matcher: 'AskUserQuestion|Write|Edit|MultiEdit|Bash',
        script: 'bin/deprecated-hook.mjs',
      },
    ],
  },
  'choosing-charcoal-icons': {
    PostToolUse: [{ matcher: 'Read', script: 'bin/icons-hook.mjs' }],
    PreToolUse: [
      {
        matcher: 'Skill|Write|Edit|MultiEdit|Bash',
        script: 'bin/icons-hook.mjs',
      },
    ],
    Stop: [{ script: 'bin/icons-hook.mjs' }],
  },
}

/** @type {Plugin[]} */
const PARTS = [
  {
    name: 'charcoal-setup',
    description:
      'Set up @charcoal-ui in an app: choose between CSS variables, Tailwind and styled-components, then wire the chosen one, with Design Token 2.0 opt-in and theme switching.',
    keywords: ['css-variables', 'tailwind', 'styled-components', 'react'],
    skills: [
      'choosing-charcoal-styling',
      'setting-up-charcoal-css-variables',
      'setting-up-charcoal-tailwind',
      'setting-up-charcoal-styled',
    ],
  },
  {
    name: 'charcoal-deprecated',
    description:
      'Keep deprecated @charcoal-ui packages and APIs out of new code, with a hook that asks the user before building on existing code that imports one.',
    keywords: ['deprecated', 'migration'],
    skills: ['avoiding-deprecated-charcoal-apis'],
  },
  {
    name: 'charcoal-tokens',
    description:
      'Choose the charcoal token for a color, text style, spacing, radius or border instead of a literal.',
    keywords: ['design-tokens'],
    skills: ['choosing-charcoal-tokens'],
  },
  {
    name: 'charcoal-icons',
    description:
      'Choose the Charcoal icon whose glyph the design draws, Icons 1.0 or 2.0, with a hook that has the agent compare the design with the glyphs before it writes icon names.',
    keywords: ['icons'],
    skills: ['choosing-charcoal-icons'],
  },
  {
    name: 'charcoal-figma',
    description:
      'Turn a Figma link into files a teammate can build from without any Figma access of their own, and build a screen from them.',
    keywords: ['figma'],
    skills: ['prepare-figma-design', 'implement-figma-design'],
  },
]

/** Every part in one plugin, under the name the marketplace has always offered. */
/** @type {Plugin} */
const ALL = {
  name: 'charcoal',
  description:
    'Every charcoal skill and hook in one plugin: setup, tokens, icons, deprecated APIs and Figma. Install the charcoal-* plugins instead to take only some of them.',
  keywords: [...new Set(PARTS.flatMap((part) => part.keywords))],
  skills: PARTS.flatMap((part) => part.skills),
}

export const PLUGINS = [ALL, ...PARTS]

/**
 * A skill named in a plugin that does not ship it, and why that may stay: the text offers
 * it as optional, so a reader without it loses nothing.
 *
 * @type {AllowedReference[]}
 */
const ALLOWED_REFERENCES = [
  {
    plugin: 'charcoal-icons',
    skill: 'choosing-charcoal-tokens',
    reason:
      'icon colors defer to the tokens skill only "where it is available"',
  },
  {
    plugin: 'charcoal-deprecated',
    skill: 'setting-up-charcoal-styled',
    reason: 'points a styled-components codebase at the setup plugin by name',
  },
  {
    plugin: 'charcoal-deprecated',
    skill: 'setting-up-charcoal-tailwind',
    reason: 'points Token 2.0 Tailwind at the setup plugin by name',
  },
]

// ---- files ---------------------------------------------------------------------------------

/**
 * Every file under `root`, relative and sorted.
 *
 * @param {string} root
 */
export const listFiles = (root) =>
  existsSync(root)
    ? readdirSync(root, { recursive: true, encoding: 'utf8' })
        .filter((path) => statSync(join(root, path)).isFile())
        .sort()
    : []

/** Tests and installed dependencies stay in the repo. @param {string} path */
const shipped = (path) =>
  !/(^|\/)node_modules(\/|$)/.test(path) && !/\.test\.[cm]?[jt]s$/.test(path)

/** @param {string} path @param {string} text */
const writeText = (path, text) => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}

/** @param {unknown} value */
const json = (value) => `${JSON.stringify(value, null, 2)}\n`

// ---- checks --------------------------------------------------------------------------------

/**
 * Skills of the repo that the plugin's text names without shipping them, minus the
 * allowlisted ones, as `skill in file` lines.
 *
 * @param {Plugin} plugin
 * @param {string} root the built plugin
 * @param {AllowedReference[]} [allowed]
 */
export const strayReferences = (plugin, root, allowed = ALLOWED_REFERENCES) => {
  const others = skillNames().filter((skill) => !plugin.skills.includes(skill))
  const ok = new Set(
    allowed.filter((a) => a.plugin === plugin.name).map((a) => a.skill),
  )
  return listFiles(root)
    .filter((path) => /\.(md|mjs|json)$/.test(path))
    .flatMap((path) => {
      const text = readFileSync(join(root, path), 'utf8')
      return others
        .filter((skill) => !ok.has(skill) && text.includes(skill))
        .map((skill) => `${skill} in ${path}`)
    })
}

/** The skills in this directory: each folder with a SKILL.md. */
export const skillNames = () =>
  readdirSync(SKILLS).filter((name) =>
    existsSync(join(SKILLS, name, 'SKILL.md')),
  )

// ---- one plugin ----------------------------------------------------------------------------

/**
 * hooks.json for the plugin's skills, or undefined when none of them ships a hook.
 *
 * @param {Plugin} plugin
 */
export const hooksOf = (plugin) => {
  /** @type {{ [event: string]: { matcher?: string, hooks: { type: string, command: string }[] }[] }} */
  const hooks = {}
  for (const skill of plugin.skills) {
    for (const [event, entries] of Object.entries(SKILL_HOOKS[skill] ?? {})) {
      hooks[event] = [
        ...(hooks[event] ?? []),
        ...entries.map(({ matcher, script }) => ({
          ...(matcher === undefined ? {} : { matcher }),
          hooks: [
            {
              type: 'command',
              command: `node "\${CLAUDE_PLUGIN_ROOT}/skills/${skill}/${script}"`,
            },
          ],
        })),
      ]
    }
  }
  return Object.keys(hooks).length === 0
    ? undefined
    : { description: `Hooks of ${plugin.name}`, hooks }
}

/**
 * `-g` keeps the identifier non-numeric, so a hash of digits with a leading zero is still
 * valid semver.
 *
 * @param {string} root
 */
const contentVersion = (root) => {
  const hash = createHash('sha256')
  for (const path of listFiles(root).filter((file) => file !== MANIFEST)) {
    hash
      .update(`${path}\0`)
      .update(readFileSync(join(root, path)))
      .update('\0')
  }
  return `${BASE_VERSION}-g${hash.digest('hex').slice(0, 8)}`
}

/**
 * Builds one plugin into `root`, which must be empty or absent. Fails when the plugin
 * names a skill it does not ship.
 *
 * @param {Plugin} plugin
 * @param {string} root
 */
export const buildPlugin = (plugin, root) => {
  for (const skill of plugin.skills) {
    const from = join(SKILLS, skill)
    if (!existsSync(join(from, 'SKILL.md'))) {
      throw new Error(`${plugin.name}: no skill ${skill}`)
    }
    for (const path of listFiles(from).filter(shipped)) {
      cpSync(join(from, path), join(root, 'skills', skill, path))
    }
  }
  const hooks = hooksOf(plugin)
  if (hooks) {
    writeText(join(root, HOOKS), json(hooks))
  }
  const stray = strayReferences(plugin, root)
  if (stray.length > 0) {
    throw new Error(
      `${plugin.name} names skills it does not ship:\n${stray.join('\n')}`,
    )
  }
  const version = contentVersion(root)
  writeText(
    join(root, MANIFEST),
    json({
      name: plugin.name,
      version,
      description: plugin.description,
      author: { name: 'pixiv' },
      homepage: REPOSITORY,
      repository: REPOSITORY,
      license: 'Apache-2.0',
      keywords: ['charcoal', 'pixiv', 'design-system', ...plugin.keywords],
    }),
  )
  return version
}

// ---- the whole tree ------------------------------------------------------------------------

const marketplace = () => ({
  name: 'charcoal',
  owner: { name: 'pixiv', url: REPOSITORY },
  metadata: {
    description:
      'Agent skills for adopting the pixiv charcoal design system (@charcoal-ui)',
  },
  plugins: PLUGINS.map((plugin) => ({
    name: plugin.name,
    source: `./plugins/${plugin.name}`,
    description: plugin.description,
    category: 'web-development',
  })),
})

/**
 * Builds every plugin and the marketplace into `root` (the repo, or a scratch copy of it),
 * replacing what the build owns there.
 *
 * @param {string} root
 */
export const buildAll = (root) => {
  rmSync(join(root, 'plugins'), { recursive: true, force: true })
  const versions = Object.fromEntries(
    PLUGINS.map((plugin) => [
      plugin.name,
      buildPlugin(plugin, join(root, 'plugins', plugin.name)),
    ]),
  )
  writeText(join(root, MARKETPLACE), json(marketplace()))
  return versions
}

/**
 * Files that differ between two trees, each marked `changed`, `missing` (only in
 * `expected`) or `extra`.
 *
 * @param {string} expected
 * @param {string} actual
 */
export const diffTrees = (expected, actual) => {
  const expectedFiles = listFiles(expected)
  const actualFiles = new Set(listFiles(actual))
  const changedOrMissing = expectedFiles.flatMap((path) => {
    if (!actualFiles.has(path)) {
      return [`missing ${path}`]
    }
    return readFileSync(join(expected, path)).equals(
      readFileSync(join(actual, path)),
    )
      ? []
      : [`changed ${path}`]
  })
  const expectedSet = new Set(expectedFiles)
  const extra = [...actualFiles]
    .filter((path) => !expectedSet.has(path))
    .map((path) => `extra ${path}`)
  return [...changedOrMissing, ...extra]
}

/** Builds into a scratch directory and compares it with what the repo holds. */
export const checkAll = () => {
  const fresh = mkdtempSync(join(tmpdir(), 'charcoal-plugins-'))
  try {
    buildAll(fresh)
    return [
      ...diffTrees(join(fresh, 'plugins'), join(ROOT, 'plugins')).map((d) =>
        d.replace(' ', ' plugins/'),
      ),
      ...diffTrees(
        join(fresh, '.claude-plugin'),
        join(ROOT, '.claude-plugin'),
      ).map((d) => d.replace(' ', ' .claude-plugin/')),
    ]
  } finally {
    rmSync(fresh, { recursive: true, force: true })
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv.includes('--check')) {
    const diffs = checkAll()
    if (diffs.length > 0) {
      console.log(
        `plugins/ is stale; run node skills/build-plugins.mjs and commit it:\n${diffs.map((d) => `  ${d}`).join('\n')}`,
      )
      process.exit(1)
    }
    console.log('plugins/ is up to date')
  } else {
    for (const [name, version] of Object.entries(buildAll(ROOT))) {
      console.log(`${relative(ROOT, join(ROOT, 'plugins', name))} ${version}`)
    }
  }
}
