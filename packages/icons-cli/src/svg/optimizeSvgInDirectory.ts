import path from 'path'
import { glob } from 'fs/promises'
import fs from 'fs-extra'
import { concurrently } from '../concurrently.ts'
import { optimizeSvg } from './optimizeSvg.ts'

/* eslint-disable no-console */

interface Options {
  convertedColor: string
  ignoreFile?: string
  normalizePathData?: boolean
}

export const optimizeSvgInDirectory = async (
  outputDir: string,
  { convertedColor, ignoreFile, normalizePathData }: Options,
) => {
  const rootDir = path.join(outputDir, 'svg')

  const ignorePatterns =
    ignoreFile !== undefined
      ? (await fs.readFile(ignoreFile, 'utf8')).trim().split(/\r?\n/u)
      : []

  const files = await Array.fromAsync(
    glob('**/*.svg', {
      cwd: rootDir,
    }),
  )

  await concurrently(
    files.map((file) => async () => {
      console.log(`Optimizing ${file}...`)
      const fullPath = path.join(rootDir, file)

      const originalSvg = await fs.readFile(fullPath, 'utf8')
      const optimizedSvg = await optimizeSvg(originalSvg, {
        convertedColor,
        withoutOptimizeBySVGO: ignorePatterns.includes(file),
        normalizePathData,
      })
      await fs.writeFile(fullPath, optimizedSvg)
    }),
  )
}
