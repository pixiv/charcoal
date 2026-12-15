# charcoal plugin

Claude Code plugin that ships agent skills for `@charcoal-ui`. The same `skills/` directory is also readable by [`npx skills`](https://github.com/vercel-labs/skills), so Codex, Cursor, and other agents install from here too.

## Skills

| Skill                               | Use it for                                                      |
| ----------------------------------- | --------------------------------------------------------------- |
| `choosing-charcoal-styling`         | Deciding between CSS variables, Tailwind, and styled-components |
| `setting-up-charcoal-css-variables` | Plain CSS, CSS Modules, vanilla-extract — the default route     |
| `setting-up-charcoal-tailwind`      | Adding the Tailwind preset                                      |
| `setting-up-charcoal-styled`        | Existing styled-components codebases, and migrating off them    |

They exist because charcoal's own documentation is not machine-readable: the docs site is a Storybook SPA that returns no content to a fetcher, npm package pages return 403, and the `pages/` docsify site has been stale since 2023. Agents that try to look charcoal up on the web reconstruct it from package internals — slowly — or invent it. Every one of the four skills spells out the Design Token 2.0 opt-in (`.ch-token-v2`), which is the step agents drop most often.

## Install

### Claude Code

```
/plugin marketplace add pixiv/charcoal
/plugin install charcoal@charcoal
```

Non-interactive:

```bash
claude plugin marketplace add pixiv/charcoal
claude plugin install charcoal@charcoal
```

### Codex, Cursor, and others

```bash
# pick agents interactively
npx skills add pixiv/charcoal

# Codex, in this project
npx skills add pixiv/charcoal -a codex

# Codex, for every project on this machine
npx skills add pixiv/charcoal -a codex --global

# one skill only
npx skills add pixiv/charcoal -s <skill-name> -a codex
```

`-a` is repeated for multiple agents (`-a codex -a cursor`); comma-separated values are rejected.

| Agent       | `-a` value    | Project           | `--global`                   |
| ----------- | ------------- | ----------------- | ---------------------------- |
| Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/`          |
| Codex       | `codex`       | `.agents/skills/` | `~/.codex/skills/`           |
| Cursor      | `cursor`      | `.agents/skills/` | `~/.cursor/skills/`          |
| OpenCode    | `opencode`    | `.agents/skills/` | `~/.config/opencode/skills/` |

Other commands: `npx skills list`, `npx skills update`, `npx skills remove`.

### Try a branch before it is merged

```bash
git clone --branch <branch> https://github.com/pixiv/charcoal /tmp/charcoal
npx skills add /tmp/charcoal -a codex
```

For Claude Code, `/plugin marketplace add /tmp/charcoal` then `/plugin install charcoal@charcoal`.

## Layout

The marketplace entry uses the repository root so Claude Code and `npx skills` discover the same files in [`skills/`](../../skills/README.md).

## Add a skill

1. Create `skills/<skill-name>/SKILL.md` with `name` and `description` in the frontmatter. The name must match the directory name.
2. Run the scenario with an agent to identify which guidance the skill needs to provide.
3. Run the checks below.

## Versioning

The npm publishing workflow runs `misc/sync-plugin-version.mts` after setting the package version. The script copies the version of `packages/foundation/package.json` to the marketplace metadata and the root plugin entry, along with any standalone plugin manifests under `plugins/`.

```bash
node misc/sync-plugin-version.mts --check
claude plugin validate --strict .
```

To confirm `npx skills` discovery from a local checkout:

```bash
cd "$(mktemp -d)" && npx skills add /path/to/charcoal -a codex -y && npx skills list
```

Then ask the agent something the skills cover — "charcoal のボタンに色が当たらない" should get you `.ch-token-v2`, not a Tailwind setup.

## If a skill does not show up

- **Wrong directory.** Older `skills` CLI releases wrote to `~/.agents/skills/`, which Claude Code does not read. Use `-a claude-code`, or install the plugin instead.
- **Stale CLI.** Manifest-aware discovery needs `skills` 1.5.16 or newer. Run `npx skills@latest add pixiv/charcoal`.
- **Restart the agent.** Skills are read at startup.
