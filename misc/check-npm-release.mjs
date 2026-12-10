import { execFileSync } from 'node:child_process'

const workspace = JSON.parse(
  execFileSync('pnpm', ['list', '--recursive', '--depth', '-1', '--json'], {
    encoding: 'utf8',
  }),
)
const publishable = workspace.filter((project) => !project.private)
const expectedVersion = process.argv[2]

for (const { name, version } of publishable) {
  if (version !== expectedVersion) {
    throw new Error(
      `${name}@${version} does not match the release version ${expectedVersion}.`,
    )
  }
}

await Promise.all(
  publishable.map(async ({ name, version }) => {
    const url = new URL(
      `/${encodeURIComponent(name)}/${encodeURIComponent(version)}`,
      'https://registry.npmjs.org',
    )
    const response = await fetch(url, { signal: AbortSignal.timeout(15_000) })
    await response.body?.cancel()

    if (response.status === 200) {
      throw new Error(`${name}@${version} already exists on npm.`)
    }
    if (response.status !== 404) {
      throw new Error(
        `Could not check ${name}@${version} on npm (HTTP ${response.status}).`,
      )
    }
  }),
)
