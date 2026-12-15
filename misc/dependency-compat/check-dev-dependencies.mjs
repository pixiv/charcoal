import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '../..')
const exactVersion =
  /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[a-zA-Z-][\da-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][\da-zA-Z-]*))*)?(?:\+[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/

function readPnpmJson(command, fallback) {
  const output = execSync(command, { cwd: root, encoding: 'utf8' }).trim()
  return output ? JSON.parse(output) : fallback
}

const projects = readPnpmJson('pnpm -r list --depth -1 --json')
const defaultCatalog = readPnpmJson('pnpm config get catalog --json', {})
const namedCatalogs = readPnpmJson('pnpm config get catalogs --json', {})

function isExactSpecifier(specifier) {
  if (typeof specifier !== 'string') return false
  const alias = /^npm:(?:@[^/]+\/)?[^@/]+@(.+)$/.exec(specifier)
  return exactVersion.test(alias ? alias[1] : specifier)
}

const violations = []
for (const { path } of projects) {
  const manifest = join(path, 'package.json')
  const { devDependencies = {} } = JSON.parse(readFileSync(manifest, 'utf8'))
  for (const [name, specifier] of Object.entries(devDependencies)) {
    if (specifier.startsWith('workspace:')) continue

    let effectiveSpecifier = specifier
    if (specifier.startsWith('catalog:')) {
      const catalogName = specifier.slice('catalog:'.length) || 'default'
      const catalog =
        catalogName === 'default'
          ? (namedCatalogs.default ?? defaultCatalog)
          : namedCatalogs[catalogName]
      effectiveSpecifier = catalog?.[name]
    }

    if (!isExactSpecifier(effectiveSpecifier)) {
      const resolution =
        effectiveSpecifier === specifier
          ? ''
          : ` (catalog value: ${effectiveSpecifier ?? 'missing'})`
      violations.push(
        `${relative(root, manifest)}: ${name}@${specifier}${resolution}`,
      )
    }
  }
}

if (violations.length) {
  console.error('Use exact versions for external devDependencies:')
  console.error(violations.join('\n'))
  process.exitCode = 1
}
