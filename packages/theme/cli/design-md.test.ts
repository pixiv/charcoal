import { expect, it } from 'vitest'
import { renderDesignMd } from './design-md.ts'

// DESIGN.md is a committed snapshot of the tokens: after a token change, run `vitest -u`.
it('DESIGN.md matches the tokens it is rendered from', async () => {
  await expect(await renderDesignMd()).toMatchFileSnapshot('../DESIGN.md')
})
