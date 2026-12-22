import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  target: 'esnext',
  sourcemap: true,
  dts: true,
  // The skill ships a copy of the built file, and people read what a skill runs.
  minify: false,
  fixedExtension: false,
})
