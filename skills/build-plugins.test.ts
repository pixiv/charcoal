import { expect, test } from 'vitest'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  buildPlugin,
  checkAll,
  hooksOf,
  PLUGINS,
  skillNames,
} from './build-plugins.mjs'

test('plugins/ and the marketplace match a fresh build (run node skills/build-plugins.mjs and commit when this fails)', () => {
  expect(checkAll()).toEqual([])
})

test('every skill ships in exactly one part, and all of them in charcoal', () => {
  const [all, ...parts] = PLUGINS
  const inParts = parts.flatMap((plugin) => plugin.skills)
  expect([...inParts].sort()).toEqual([...skillNames()].sort())
  expect(new Set(inParts).size).toBe(inParts.length)
  expect([...all.skills].sort()).toEqual([...skillNames()].sort())
})

test('a plugin carries only the hooks of its own skills', () => {
  const byName = Object.fromEntries(PLUGINS.map((p) => [p.name, p]))
  const commands = (name: string) =>
    JSON.stringify(hooksOf(byName[name]) ?? {}).match(/skills\/[\w-]+/g) ?? []
  expect(new Set(commands('charcoal-icons'))).toEqual(
    new Set(['skills/choosing-charcoal-icons']),
  )
  expect(hooksOf(byName['charcoal-tokens'])).toBeUndefined()
  expect(new Set(commands('charcoal'))).toEqual(
    new Set([
      'skills/avoiding-deprecated-charcoal-apis',
      'skills/choosing-charcoal-icons',
    ]),
  )
})

test('a plugin that names a skill it does not ship fails the build', () => {
  const root = mkdtempSync(join(tmpdir(), 'charcoal-plugin-'))
  expect(() =>
    buildPlugin(
      {
        name: 'only-styling',
        description: '',
        keywords: [],
        skills: ['choosing-charcoal-styling'],
      },
      root,
    ),
  ).toThrow(/setting-up-charcoal-tailwind in skills\/choosing-charcoal-styling/)
})
