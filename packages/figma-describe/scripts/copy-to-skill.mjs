/**
 * A skill is installed by copying its folder, with no `npm install`, so
 * prepare-figma-design carries the built library beside its own scripts.
 */
import { readFile, writeFile } from 'node:fs/promises'

const built = await readFile(
  new URL('../dist/index.js', import.meta.url),
  'utf8',
)
await writeFile(
  new URL(
    '../../../skills/prepare-figma-design/bin/figma-describe.mjs',
    import.meta.url,
  ),
  '// Generated from packages/figma-describe by `pnpm build`. Do not edit.\n// @ts-nocheck\n' +
    built.replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '\n'),
)
