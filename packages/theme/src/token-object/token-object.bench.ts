import { camelCaseKeys, createCSSTokenObject, createTokenObject } from '.'
import lightToken from '../json/pixiv-light.json'
import darkToken from '../json/pixiv-dark.json'
import baseToken from '../json/base.json'

import { test } from 'vitest'

describe.each([
  ['light theme', lightToken],
  ['dark theme', darkToken],
] as const)('createTokenObject test: %s', (description, token) => {
  test('benchmarks token object creation for the theme', async ({ bench }) => {
    await bench('benchmarks token object creation for the theme', () => {
      createTokenObject(token, baseToken)
    }).run()
  })

  test('benchmarks token object creation with camelCase formatting', async ({
    bench,
  }) => {
    await bench(
      'benchmarks token object creation with camelCase formatting',
      () => {
        camelCaseKeys(createTokenObject(token, baseToken))
      },
    ).run()
  })

  test('benchmarks css token object creation', async ({ bench }) => {
    await bench('benchmarks css token object creation', () => {
      createCSSTokenObject(token, (value) => `charcoal-${value}`)
    }).run()
  })
})
