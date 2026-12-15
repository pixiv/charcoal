# charcoal plugin

Claude Code plugin that ships agent skills for `@charcoal-ui`. The same `skills/` directory is also readable by [`npx skills`](https://github.com/vercel-labs/skills), so Codex, Cursor, and other agents install from here too.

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

## Versioning

The npm publishing workflow runs `misc/sync-plugin-version.mts` after setting the package version. The script copies the version of `packages/foundation/package.json` to the marketplace metadata and the root plugin entry, along with any standalone plugin manifests under `plugins/`.

```bash
node misc/sync-plugin-version.mts --check
claude plugin validate --strict .
```
