# charcoal agent skills

Skills that teach coding agents how to adopt `@charcoal-ui` in an application, and how to
choose its tokens once it is in.

### Setting it up

| Skill                               | Use it for                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| `choosing-charcoal-styling`         | Deciding between CSS variables, Tailwind, and styled-components                |
| `setting-up-charcoal-css-variables` | Plain CSS, CSS Modules, vanilla-extract — the default route                    |
| `setting-up-charcoal-tailwind`      | Adding the Tailwind preset                                                     |
| `setting-up-charcoal-styled`        | Existing styled-components codebases, and migrating off them                   |
| `avoiding-deprecated-charcoal-apis` | Keeping deprecated packages and APIs out of new code; what each package is for |

### Writing the UI

| Skill                      | Use it for                                                      |
| -------------------------- | --------------------------------------------------------------- |
| `choosing-charcoal-tokens` | Which color, text style, spacing, radius or border token to use |
| `choosing-charcoal-icons`  | Which icon name draws the glyph in the design, Icons 1.0 or 2.0 |
| `prepare-figma-design`     | Turning a Figma link into files a teammate can build from       |
| `implement-figma-design`   | Building a screen from those files, and checking it matches     |

The Figma pair is split because the two jobs need different things, and only one of them
needs Figma. `prepare-figma-design` ships `bin/fetch-design.mjs`, which turns a figma.com
link into the design's structure, each node's materials named as charcoal tokens, the
text of every node and the bitmaps it uses — no Dev Mode seat, only a read-only personal
access token. Whoever has that token runs it once and commits the three files it writes.

`implement-figma-design` starts from those files and needs no Figma access, no token and
no seat. Its `bin/check-design.mjs` renders what you built and names where it departs
from the design, which is the only way to catch the failure the source cannot show you:
every component imported, every value written as a token, and none of them applied.

Neither script has any dependencies.

`choosing-charcoal-tokens` is a short decision guide over the design team's guidelines
under `references/`, which are authored in Japanese and are the source of truth for which
token goes where. The guide only routes to them: it is a table of pointers, and is worth
nothing shipped without the pages it points at.

They exist because charcoal's own documentation is not machine-readable: the docs site is a Storybook SPA that returns no content to a fetcher, npm package pages return 403, and the `pages/` docsify site has been stale since 2023. Agents that try to look charcoal up on the web reconstruct it from package internals — slowly — or invent it.

## Install for Claude Code

As a plugin, from this repository:

```
/plugin marketplace add pixiv/charcoal
/plugin install charcoal@charcoal
```

Non-interactive:

```bash
claude plugin marketplace add pixiv/charcoal
claude plugin install charcoal@charcoal
```

### The deprecated-package hook

The Claude Code plugin also ships a hook (`hooks/hooks.json`). When the agent reads existing code that imports `@charcoal-ui/react-sandbox` or `@charcoal-ui/tailwind-diff`, the hook tells it the package is deprecated and that migrating is the user's call. Until the agent has asked with AskUserQuestion, its writes to code files are blocked. Without the hook, agents read such code and built on it without asking, even with the skill installed and an instruction to ask in the skill.

In a headless run where nobody can answer (`claude -p` in CI, say), set `CHARCOAL_DEPRECATED_GATE=0` to keep the note and drop the block. `npx skills` installs skills only, so this hook is Claude Code plugin only.

### The icon hook

The plugin's second hook (`skills/choosing-charcoal-icons/bin/icons-hook.mjs`) keeps agents from naming icons from memory. The skill alone was not enough: building a screen, agents often wrote icon names from memory without loading it, and even after loading it they went back to the Icons 1.0 name they remembered over the glyph the comparison ranked first. A write that renders a Charcoal icon, or draws one by hand with a symbol character or CSS on empty elements, is blocked until `choosing-charcoal-icons` is loaded. After that, the first write is sent back once when the design has not been compared with the glyphs (`bin/match-icon.mjs`), when the names disagree with that comparison, or when icons are still drawn by hand; at Stop, hand-drawn icons that were sent back and are still there are pointed out once. On a selection-only benchmark of icons never used in tuning (Codex, 144 picks), agents chose 17 right with no plugin, 128 with the skill alone, and 138 with the skill and this hook.

## Install for Codex, Cursor, and others

[`npx skills`](https://github.com/vercel-labs/skills) reads the same files and installs them for any supported agent.

```bash
# pick agents interactively
npx skills add pixiv/charcoal

# Codex, in this project
npx skills add pixiv/charcoal -a codex

# Codex, for every project on this machine
npx skills add pixiv/charcoal -a codex --global

# just one skill
npx skills add pixiv/charcoal -s choosing-charcoal-styling -a codex
```

`-a` is repeated for multiple agents (`-a codex -a cursor`); comma-separated values are rejected.

Where the files land:

| Agent       | `-a` value    | Project           | `--global`                   |
| ----------- | ------------- | ----------------- | ---------------------------- |
| Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/`          |
| Codex       | `codex`       | `.agents/skills/` | `~/.codex/skills/`           |
| Cursor      | `cursor`      | `.agents/skills/` | `~/.cursor/skills/`          |
| OpenCode    | `opencode`    | `.agents/skills/` | `~/.config/opencode/skills/` |

Other commands: `npx skills list`, `npx skills update`, `npx skills remove`, and `npx skills use pixiv/charcoal` to print the guidance without installing.

## Try a branch before it is merged

```bash
git clone --branch <branch> https://github.com/pixiv/charcoal /tmp/charcoal
npx skills add /tmp/charcoal -a codex
```

For Claude Code, `/plugin marketplace add /tmp/charcoal` then `/plugin install charcoal@charcoal`.

## Verify

```bash
npx skills list
```

Then ask the agent something the skills cover — "charcoal のボタンに色が当たらない" should get you `.ch-token-v2`, not a Tailwind setup.

## If a skill does not show up

- **Wrong directory.** Older releases of the CLI wrote to `~/.agents/skills/` while Claude Code reads only `~/.claude/skills/`. Use `-a claude-code`, or move the directory. Codex, Copilot CLI, and Gemini CLI do read `~/.agents/skills/`.
- **Stale CLI.** Skill discovery needs 1.5.16 or newer. Run `npx skills@latest add pixiv/charcoal`.
- **Restart the agent.** Skills are read at startup.

## Layout

```
charcoal/
├── .claude-plugin/
│   └── marketplace.json   # Claude Code plugin entry
├── hooks/
│   └── hooks.json         # the deprecated-package and icon hooks, plugin only
└── skills/
    ├── choosing-charcoal-styling/SKILL.md
    ├── setting-up-charcoal-css-variables/SKILL.md
    ├── setting-up-charcoal-tailwind/SKILL.md
    ├── setting-up-charcoal-styled/SKILL.md
    ├── avoiding-deprecated-charcoal-apis/
    │   ├── SKILL.md
    │   ├── references/packages.md
    │   └── bin/deprecated-hook.mjs   # what hooks/hooks.json runs
    ├── choosing-charcoal-tokens/
    │   ├── SKILL.md
    │   └── references/        # the design team's guidelines
    ├── choosing-charcoal-icons/
    │   ├── SKILL.md
    │   ├── references/        # React SVG, Tailwind and custom-element routes
    │   └── bin/               # icons-hook.mjs and match-icon.mjs
    ├── prepare-figma-design/
    │   ├── SKILL.md
    │   └── bin/               # fetch-design.mjs and its modules
    └── implement-figma-design/
        ├── SKILL.md
        └── bin/               # check-design.mjs
```

Both installers read the same `skills/` directory — `npx skills` scans it directly, and also honours the `.claude-plugin/` manifest. There is one copy of every fact.

## Versioning

The plugin version follows `@charcoal-ui`; do not edit it by hand. The npm publishing workflow runs `misc/sync-plugin-version.mts` after setting the package version, which copies the version of `packages/foundation/package.json` to `.claude-plugin/marketplace.json`. Claude Code only delivers changes when the version goes up, so plugin users get a skill edit with the next charcoal release.

```bash
node misc/sync-plugin-version.mts --check
claude plugin validate --strict .
```

## Editing

A skill lives in `skills/<skill-name>/SKILL.md`, and the `name` in its frontmatter must match the directory name.

Skills are written against real failures, not from memory. Before changing one, run the scenario it covers against an agent that does _not_ have the skill, record what it actually gets wrong, and write only what closes that gap. `superpowers:writing-skills` describes the loop.
