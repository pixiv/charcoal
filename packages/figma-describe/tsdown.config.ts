import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import prettier from 'prettier'
import { defineConfig } from 'tsdown'

const skillCopy = fileURLToPath(
  new URL(
    '../../skills/prepare-figma-design/bin/figma-describe.mjs',
    import.meta.url,
  ),
)

const shared = {
  entry: { index: 'src/index.ts' },
  target: 'esnext',
  // The skill ships a copy of the built file, and people read what a skill runs.
  minify: false,
} as const

export default defineConfig([
  {
    ...shared,
    format: ['esm', 'cjs'],
    sourcemap: true,
    dts: true,
    fixedExtension: false,
  },
  {
    // A skill is installed by copying its folder, with no `npm install`, so
    // prepare-figma-design carries the built library beside its own scripts.
    ...shared,
    entry: { 'figma-describe': 'src/index.ts' },
    format: 'esm',
    outDir: '../../skills/prepare-figma-design/bin',
    clean: false,
    dts: false,
    sourcemap: false,
    fixedExtension: true,
    outputOptions: {
      banner:
        '// Generated from packages/figma-describe by `pnpm build`. Do not edit.\n// @ts-nocheck',
    },
    // Formatted as the rest of the repository is, so it is read and diffed like the
    // scripts beside it, and `prettier --check` covers it with no exception.
    async onSuccess() {
      const code = await readFile(skillCopy, 'utf8')
      const options = await prettier.resolveConfig(skillCopy)
      await writeFile(
        skillCopy,
        await prettier.format(code, { ...options, filepath: skillCopy }),
      )
    },
  },
])
