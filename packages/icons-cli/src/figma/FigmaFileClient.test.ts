import path from 'node:path'
import { readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import fs from 'fs-extra'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FigmaFileClient } from './FigmaFileClient'

const mockFetch = vi.fn<typeof fetch>()
const imageResponse = {
  images: {
    'component-1': 'https://example.com/icon.svg',
  },
}

function createV2FileResponse({
  setName,
  components,
}: {
  setName: string
  components: { id: string; name: string }[]
}) {
  return {
    document: {
      children: [
        {
          type: 'CANVAS',
          name: 'Icons 一覧',
          children: [
            {
              type: 'FRAME',
              name: 'Frame',
              children: [
                {
                  type: 'COMPONENT_SET',
                  id: 'set-1',
                  name: setName,
                  children: components.map((component) => ({
                    type: 'COMPONENT',
                    ...component,
                  })),
                },
              ],
            },
          ],
        },
      ],
    },
  }
}

function mockExport(setName: string, componentName: string) {
  mockFetch
    .mockResolvedValueOnce(
      Response.json(
        createV2FileResponse({
          setName,
          components: [{ id: 'component-1', name: componentName }],
        }),
      ),
    )
    .mockResolvedValueOnce(Response.json(imageResponse))
    .mockResolvedValueOnce(new Response('<svg><path /></svg>'))
}

describe('FigmaFileClient', () => {
  let workDir: string
  let consoleLogSpy: ReturnType<typeof vi.spyOn>

  beforeEach(async () => {
    workDir = await fs.mkdtemp(path.join(tmpdir(), 'icons-cli-'))
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined)
    await fs.remove(path.join(tmpdir(), 'escaped'))

    vi.stubGlobal('fetch', mockFetch)
  })

  afterEach(async () => {
    consoleLogSpy.mockRestore()
    vi.unstubAllGlobals()
    mockFetch.mockReset()
    await fs.remove(path.join(tmpdir(), 'escaped'))
    await fs.remove(workDir)
  })

  it('v2 variant に ../ を含んでも OUTPUT_ROOT_DIR の外へ書き込まない', async () => {
    mockExport('alert', 'size=../../escaped,color=default')

    const outputRootDir = path.join(workDir, 'out')
    const outsidePath = path.join(tmpdir(), 'escaped', 'default', 'alert.svg')

    const client = new FigmaFileClient(
      'https://www.figma.com/file/FILE_ID/Test',
      'token',
      'svg',
      'v2',
    )

    await client.loadSvg(outputRootDir)

    await expect(fs.pathExists(outsidePath)).resolves.toBe(false)
  })

  it('component set name に ../ を含んでも OUTPUT_ROOT_DIR の外へ書き込まない', async () => {
    mockExport('../../pwned', 'size=16')

    const outputRootDir = path.join(workDir, 'out')
    const outsidePath = path.join(workDir, 'pwned.svg')

    const client = new FigmaFileClient(
      'https://www.figma.com/file/FILE_ID/Test',
      'token',
      'svg',
      'v2',
    )

    await client.loadSvg(outputRootDir)

    await expect(fs.pathExists(outsidePath)).resolves.toBe(false)
  })

  it('正常な v2 名称なら想定ディレクトリに export される', async () => {
    mockExport('alert', 'size=16,color=default')

    const outputRootDir = path.join(workDir, 'out')
    const outputFile = path.join(outputRootDir, '16', 'default', 'alert.svg')

    const client = new FigmaFileClient(
      'https://www.figma.com/file/FILE_ID/Test',
      'token',
      'svg',
      'v2',
    )

    await client.loadSvg(outputRootDir)

    await expect(fs.pathExists(outputFile)).resolves.toBe(true)
    await expect(readFile(outputFile, 'utf8')).resolves.toBe(
      '<svg><path /></svg>',
    )
  })

  it('/design から始まる URL でも fileId を取得できる', async () => {
    mockExport('alert', 'size=16,color=default')

    const outputRootDir = path.join(workDir, 'out')
    const outputFile = path.join(outputRootDir, '16', 'default', 'alert.svg')

    const client = new FigmaFileClient(
      'https://www.figma.com/design/FILE_ID/Test?node-id=1-2',
      'token',
      'svg',
      'v2',
    )

    await client.loadSvg(outputRootDir)

    const apiOptions = {
      headers: { 'X-Figma-Token': 'token' },
      redirect: 'error',
    }
    expect(mockFetch).toHaveBeenNthCalledWith(
      1,
      new URL('https://api.figma.com/v1/files/FILE_ID'),
      apiOptions,
    )
    expect(mockFetch).toHaveBeenNthCalledWith(
      2,
      new URL(
        'https://api.figma.com/v1/images/FILE_ID?format=svg&ids=component-1&scale=1',
      ),
      apiOptions,
    )
    expect(mockFetch).toHaveBeenNthCalledWith(3, 'https://example.com/icon.svg')
    await expect(fs.pathExists(outputFile)).resolves.toBe(true)
  })

  it('v2 の画像 URL を分割して取得し、各レスポンスの SVG を保存する', async () => {
    const components = Array.from({ length: 529 }, (_, index) => ({
      id: `12345:${10000 + index}`,
      name: `size=${index + 1},color=default`,
    }))
    const imageUrl = 'https://example.com/icon.svg'
    const svg = '<svg><path /></svg>'
    const batchOffsets = [0, 200, 400]

    mockFetch.mockResolvedValueOnce(
      Response.json(createV2FileResponse({ setName: 'alert', components })),
    )
    for (const offset of batchOffsets) {
      mockFetch.mockResolvedValueOnce(
        Response.json({ images: { [components[offset].id]: imageUrl } }),
      )
    }
    mockFetch.mockImplementation(async () => new Response(svg))

    const outputRootDir = path.join(workDir, 'out')
    const client = new FigmaFileClient(
      'https://www.figma.com/file/FILE_ID/Test',
      'token',
      'svg',
      'v2',
    )

    await client.loadSvg(outputRootDir)

    expect(mockFetch).toHaveBeenCalledTimes(7)
    for (const [index, offset] of batchOffsets.entries()) {
      const requestUrl = new URL(String(mockFetch.mock.calls[index + 1][0]))
      expect(requestUrl.pathname).toBe('/v1/images/FILE_ID')
      expect(requestUrl.searchParams.get('ids')?.split(',')).toEqual(
        components.slice(offset, offset + 200).map(({ id }) => id),
      )
      const outputFile = path.join(
        outputRootDir,
        String(offset + 1),
        'default',
        'alert.svg',
      )
      await expect(readFile(outputFile, 'utf8')).resolves.toBe(svg)
    }
  })
})
