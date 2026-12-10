import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'
import { renderDesignMd } from './design-md.ts'

const rendered = renderDesignMd()

describe('DESIGN.md', () => {
  // DESIGN.md is a committed snapshot of the tokens: after a token change, run `vitest -u`.
  it('matches the tokens it is rendered from', async () => {
    await expect(rendered).toMatchFileSnapshot('../DESIGN.md')
  })

  it('references only tokens it defines', () => {
    const tokens = parse(
      rendered.split('\n---\n')[0].replace(/^---\n/, ''),
    ) as Record<string, unknown>
    const resolves = (path: string) =>
      path
        .split('.')
        .reduce<unknown>(
          (node, key) =>
            node && typeof node === 'object'
              ? (node as Record<string, unknown>)[key]
              : undefined,
          tokens,
        ) !== undefined
    const references = [
      ...rendered.matchAll(
        /\{((?:colors|typography|rounded|spacing)\.[^}]+)\}/g,
      ),
    ].map((m) => m[1])
    expect(references.length).toBeGreaterThan(0)
    for (const reference of references)
      expect(resolves(reference), reference).toBe(true)
  })
})
