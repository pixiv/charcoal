import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

// Opt in only overrides that were added for a security fix. Keep related
// compatibility overrides together when their consumers must move in step.
const groups = [
  {
    overrides: {
      'css-select@5 || 6>css-what': '8.1.0',
      'svgo@3 || 4>css-what': '8.1.0',
    },
    minimums: { 'css-what': '8.1.0' },
  },
  {
    overrides: {
      '@storybook/test-runner@0.26.1>uuid': '11.1.1',
      'istanbul-lib-processinfo@2>uuid': '11.1.1',
      'jest-junit@16>uuid': '11.1.1',
    },
    minimums: { uuid: '11.1.1' },
  },
  {
    overrides: {
      'glob@>=10 <14.0.6': '14.0.6',
      'minimatch@>=7 <11.0.8': '11.0.8',
      '@pixiv/eslint-config@2.0.2>eslint-plugin-import-x': '4.18.1',
    },
    // Older majors still in the repository are outside these overrides.
    minimums: { glob: '14.0.6', minimatch: '11.0.8' },
    legacyMajors: { glob: [7, 8], minimatch: [3, 5] },
  },
]

const workspaceFile = 'pnpm-workspace.yaml'
const lockfile = 'pnpm-lock.yaml'

function pnpm(args, acceptedStatuses = [0]) {
  const result = spawnSync('pnpm', args, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  })
  if (result.error) throw result.error
  if (!acceptedStatuses.includes(result.status)) {
    throw new Error(
      `pnpm ${args.join(' ')} failed: ${result.stderr || result.stdout}`,
    )
  }
  return result.stdout
}

function getOverrides() {
  const value = pnpm(['config', 'get', 'overrides', '--json']).trim()
  return value ? (JSON.parse(value) ?? {}) : {}
}

// pnpm writes these top-level mappings as single-line entries. Fail if an
// opted-in key uses another representation, instead of rewriting the YAML.
function mappingKey(line) {
  return /^  (?:'([^']+)'|"([^"]+)"|([^ '\"][^:]*?)):(?=\s|$)/
    .exec(line)
    ?.slice(1)
    .find((key) => key !== undefined)
}

function mappingLines(contents, section) {
  const lines = contents.split('\n')
  const start = lines.indexOf(`${section}:`)
  if (start === -1) return []
  const end = lines.findIndex(
    (line, index) => index > start && /^\S/.test(line),
  )
  return lines.slice(start + 1, end === -1 ? undefined : end)
}

function removeOverrides(contents, keys) {
  const section = mappingLines(contents, 'overrides')
  const removed = new Set()
  const remaining = section.filter((line) => {
    const key = mappingKey(line)
    if (!keys.includes(key)) return true
    removed.add(key)
    return false
  })
  if (removed.size !== keys.length)
    throw new Error('Could not locate every override in workspace YAML')
  // Preserve comments belonging to retained mappings, including Playwright.
  const comments = []
  const kept = []
  for (const line of section) {
    if (line.startsWith('  #')) comments.push(line)
    else {
      if (remaining.includes(line)) kept.push(...comments, line)
      comments.length = 0
    }
  }
  return contents.replace(
    ['overrides:', ...section].join('\n'),
    ['overrides:', ...kept, ...comments].join('\n'),
  )
}

function auditFindings() {
  const report = JSON.parse(pnpm(['audit', '--json'], [0, 1]))
  if (
    'error' in report ||
    !report.advisories ||
    !report.metadata?.vulnerabilities
  ) {
    throw new Error('pnpm audit did not return a vulnerability report')
  }
  return new Set(
    Object.entries(report.advisories).flatMap(([id, advisory]) =>
      advisory.findings.flatMap(({ version, paths }) =>
        paths.map((path) => JSON.stringify([id, version, path])),
      ),
    ),
  )
}

function isSafeVersion(version, minimum, legacyMajors) {
  const parts = /^(\d+)\.(\d+)\.(\d+)(?:\+[\w.-]+)?$/.exec(version)
  if (!parts) return false
  const installed = parts.slice(1).map(Number)
  if (legacyMajors.includes(installed[0])) return true
  const floor = minimum.split('.').map(Number)
  const difference = installed
    .map((part, index) => part - floor[index])
    .find((part) => part !== 0)
  return difference === undefined || difference > 0
}

function checkMinimums(contents, acceptedGroups) {
  const packages = mappingLines(contents, 'packages')
    .map(mappingKey)
    .filter(Boolean)
  for (const { minimums, legacyMajors = {} } of acceptedGroups) {
    for (const [name, minimum] of Object.entries(minimums)) {
      for (const key of packages) {
        if (!key.startsWith(`${name}@`)) continue
        const version = key.slice(name.length + 1)
        if (!isSafeVersion(version, minimum, legacyMajors[name] ?? [])) {
          return `${name}@${version} is below the required safe version ${minimum}`
        }
      }
    }
  }
}

const originalOverrides = getOverrides()
const eligible = groups
  .map((group) => ({
    ...group,
    keys: Object.keys(group.overrides).filter((key) =>
      Object.hasOwn(originalOverrides, key),
    ),
  }))
  .filter(
    ({ keys, overrides }) =>
      keys.length &&
      keys.every((key) => originalOverrides[key] === overrides[key]),
  )

if (!eligible.length) {
  console.log('No registered security overrides to check.')
  process.exit(0)
}

const baseline = auditFindings()
const accepted = []
for (const candidate of eligible) {
  const previousWorkspace = readFileSync(workspaceFile, 'utf8')
  const previousLock = readFileSync(lockfile, 'utf8')
  const previousOverrides = getOverrides()
  let keep = false
  try {
    writeFileSync(
      workspaceFile,
      removeOverrides(previousWorkspace, candidate.keys),
    )
    const expected = { ...previousOverrides }
    for (const key of candidate.keys) delete expected[key]
    const actual = getOverrides()
    if (
      Object.keys(actual).length !== Object.keys(expected).length ||
      Object.entries(expected).some(([key, value]) => actual[key] !== value)
    ) {
      throw new Error('Workspace edit changed unexpected overrides')
    }

    pnpm([
      'install',
      '--lockfile-only',
      '--no-frozen-lockfile',
      '--ignore-scripts',
    ])
    const resolved = readFileSync(lockfile, 'utf8')
    const lockOverrides = mappingLines(resolved, 'overrides').map(mappingKey)
    if (candidate.keys.some((key) => lockOverrides.includes(key))) {
      throw new Error('pnpm retained a removed override in the lockfile')
    }
    const unsafe = checkMinimums(resolved, [...accepted, candidate])
    if (unsafe) {
      console.log(`Keeping ${candidate.keys.join(', ')}: ${unsafe}`)
      continue
    }
    const regressions = [...auditFindings()].filter(
      (finding) => !baseline.has(finding),
    )
    if (regressions.length) {
      console.log(
        `Keeping ${candidate.keys.join(', ')}: ${regressions.length} new audit finding(s)`,
      )
      continue
    }
    keep = true
    accepted.push(candidate)
    console.log(`Removing ${candidate.keys.join(', ')}`)
  } finally {
    if (!keep) {
      writeFileSync(workspaceFile, previousWorkspace)
      writeFileSync(lockfile, previousLock)
    }
  }
}
