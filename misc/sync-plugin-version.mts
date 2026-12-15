#!/usr/bin/env node
import { glob, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

type Versioned = { version?: string }
type Marketplace = {
  metadata: Versioned
  plugins: (Versioned & { source?: string })[]
}

process.chdir(path.join(import.meta.dirname, '..'))

const versionSource = 'packages/foundation/package.json'
const check = process.argv.includes('--check')
const { version } = JSON.parse(await readFile(versionSource, 'utf8')) as {
  version: string
}
let drifted = false

async function syncManifest<T extends object>(
  file: string,
  entries: (manifest: T) => Versioned[],
) {
  const manifest = JSON.parse(await readFile(file, 'utf8')) as T
  const stale = entries(manifest).filter((entry) => entry.version !== version)
  if (stale.length === 0) return

  drifted = true
  console.log(`${file}: version must match ${versionSource} (${version})`)
  if (check) return

  for (const entry of stale) entry.version = version
  const prettier = await import('prettier')
  const options = await prettier.resolveConfig(file)
  const formatted = await prettier.format(JSON.stringify(manifest, null, 2), {
    ...options,
    filepath: file,
  })
  await writeFile(file, formatted)
}

await syncManifest<Marketplace>(
  '.claude-plugin/marketplace.json',
  (manifest) => [
    manifest.metadata,
    ...manifest.plugins.filter((plugin) => plugin.source === './'),
  ],
)

for await (const file of glob('plugins/*/.claude-plugin/plugin.json')) {
  await syncManifest<Versioned>(file, (manifest) => [manifest])
}

if (check && drifted) process.exitCode = 1
