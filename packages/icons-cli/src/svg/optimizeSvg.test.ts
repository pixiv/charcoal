import { describe, expect, it } from 'vitest'
import { optimizeSvg } from './optimizeSvg.ts'

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">' +
  '<path d="M4 5h2v2H4z"/><path d="M12 5h2v2h-2z"/></svg>'
const convertedColor = '#858585'

it('preserves viewBox and only replaces the configured color', async () => {
  const input =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">' +
    '<path fill="#858585" fill-opacity=".5" d="M4 5h2v2H4z"/>' +
    '<path fill="#123456" d="M12 5h2v2h-2z"/></svg>'

  const output = await optimizeSvg(input, { convertedColor })

  expect(output).toContain('viewBox="0 0 24 24"')
  expect(output).toContain('fill="currentColor"')
  expect(output).toContain('fill="#123456"')
  expect(output).not.toContain('fill-opacity')
})

describe('normalizePathData', () => {
  it('shortens subpath commands after the first pass merges adjacent paths', async () => {
    expect(await optimizeSvg(svg, { convertedColor })).toContain(
      '<path d="M4 5h2v2H4zM12 5h2v2h-2z"/>',
    )
    expect(
      await optimizeSvg(svg, { convertedColor, normalizePathData: true }),
    ).toContain('<path d="M4 5h2v2H4zm8 0h2v2h-2z"/>')
  })

  it('keeps path data intact when SVGO is disabled', async () => {
    const output = await optimizeSvg(svg, {
      convertedColor,
      normalizePathData: true,
      withoutOptimizeBySVGO: true,
    })

    expect(output).toContain('<path d="M4 5h2v2H4z"></path>')
    expect(output).toContain('<path d="M12 5h2v2h-2z"></path>')
  })
})

describe('optimizeSvg', () => {
  it('inlines stylesheet selectors while keeping the generated viewBox', async () => {
    const styledSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">' +
      '<style>.primary{fill:red}</style>' +
      '<path class="primary" d="M2 2h6v6H2z"/><path d="M12 12h6v6h-6z"/></svg>'

    const output = await optimizeSvg(styledSvg, { convertedColor })

    expect(output).toContain('viewBox="0 0 24 24"')
    expect(output).toContain('fill="red"')
    expect(output).not.toContain('<style')
  })
})
