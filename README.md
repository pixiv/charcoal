# @charcoal-ui ― PIXIV Design System monorepo

[![test](https://github.com/pixiv/charcoal/actions/workflows/test.yml/badge.svg)](https://github.com/pixiv/charcoal/actions/workflows/test.yml)
[![Storybook](./.storybook/badge.svg)](https://pixiv.github.io/charcoal)

This is the monorepo for the `@charcoal-ui` packages by pixiv.

## How to use

See our [documentation](https://charcoal-web.pixiv.design/), or README of each package in `/packages`.

## NPM Packages

| package                      | version                                                                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| @charcoal-ui/foundation      | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/foundation)](https://www.npmjs.com/package/@charcoal-ui/foundation)           |
| @charcoal-ui/icons           | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/icons)](https://www.npmjs.com/package/@charcoal-ui/icons)                     |
| @charcoal-ui/icons-cli       | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/icons-cli)](https://www.npmjs.com/package/@charcoal-ui/icons-cli)             |
| @charcoal-ui/react           | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/react)](https://www.npmjs.com/package/@charcoal-ui/react)                     |
| @charcoal-ui/react-sandbox   | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/react-sandbox)](https://www.npmjs.com/package/@charcoal-ui/react-sandbox)     |
| @charcoal-ui/styled          | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/styled)](https://www.npmjs.com/package/@charcoal-ui/styled)                   |
| @charcoal-ui/tailwind-config | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/tailwind-config)](https://www.npmjs.com/package/@charcoal-ui/tailwind-config) |
| @charcoal-ui/tailwind-diff   | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/tailwind-diff)](https://www.npmjs.com/package/@charcoal-ui/tailwind-diff)     |
| @charcoal-ui/theme           | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/theme)](https://www.npmjs.com/package/@charcoal-ui/theme)                     |
| @charcoal-ui/utils           | [![styled npm version](https://img.shields.io/npm/v/@charcoal-ui/utils)](https://www.npmjs.com/package/@charcoal-ui/utils)                     |

## Contribution

### Setup

Requires `pnpm`.

```sh
pnpm env use --global `cat .node-version`
# or prefer nodenv if you don't want modify global node version
# nodenv install `cat .node-version`

pnpm install
```

### Development

Start the development server on http://localhost:6006

```sh
pnpm build
pnpm storybook

# clean up artifacts for rebuilding
pnpm clean
```

### Dependency versions

- Pin external dev dependencies to exact versions. Use `pnpm add --save-dev --save-exact` when adding one, and put versions shared across workspaces in the catalog in `pnpm-workspace.yaml`.
- Use compatible ranges for published dependencies. Declare the versions we support in `peerDependencies` and verify those versions in CI before changing the range.
- Commit manifest and lockfile changes together. Update related tools together through the existing Dependabot groups.

### Commit

`@charcoal-ui` is using [commitlint](https://github.com/conventional-changelog/commitlint) and following the [Conventional Commits](https://www.conventionalcommits.org/ja/v1.0.0/) rules.

The pre-commit hook runs `lint-staged` to format supported staged files and run
ESLint with automatic fixes on staged JavaScript and TypeScript files. Formatting
and ESLint run sequentially on these files. Unstaged changes are left untouched,
and lint errors or warnings prevent the commit.

To fix formatting and lint issues across the repository manually, run `pnpm fmt`.
For a work-in-progress commit, `git commit --no-verify` skips the pre-commit and
commit-msg hooks; run the checks before opening a pull request.
