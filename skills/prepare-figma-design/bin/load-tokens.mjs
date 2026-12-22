/**
 * The token files on disk, read and picked by theme. What they mean is
 * `figma-describe.mjs`'s business.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { indexTokens } from './figma-describe.mjs'

/** @import { Tokens } from './figma-describe.mjs' */

/**
 * Every token in a directory of Style Dictionary JSON, or nothing when no directory is
 * given: the pack then writes literal values.
 *
 * @param {string | undefined | null} dir
 * @param {string} [theme]
 * @returns {Tokens | undefined}
 */
export function loadTokens(dir, theme = 'light') {
  if (dir === undefined || dir === null) {
    return undefined
  }
  if (dir === '') {
    throw new Error('--tokens needs a directory')
  }
  // A mistyped path must not read as a design system that simply has no token for
  // anything: the pack would come back full of raw hex and look like a ranking failure.
  if (!existsSync(dir)) {
    throw new Error(`--tokens: no such directory: ${dir}`)
  }

  // A design system ships one file per theme, and they define the same keys with
  // different values. Reading every file into one map means whichever the filesystem
  // listed last wins, so the same design resolves differently on ext4 and APFS. Take
  // the files that are not a theme, plus the one theme asked for, in a fixed order.
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
  const other = files.filter((f) => !/(light|dark)/i.test(f))
  if (theme === '') {
    throw new Error('--theme needs a name, such as light or dark')
  }
  const wanted = theme.toLowerCase()
  const chosen = files.filter((f) => f.toLowerCase().includes(wanted))
  if (chosen.length > 1) {
    // `--theme pixiv` matches pixiv-light.json and pixiv-dark.json alike, and merging
    // them is the order-dependence this whole function exists to avoid.
    throw new Error(
      `--theme ${theme} matches more than one file: ${chosen.join(', ')}`,
    )
  }
  if (chosen.length === 0 && other.length !== files.length) {
    // Carrying on with the shared files alone drops every semantic token silently,
    // which looks like a design system that only has a palette.
    throw new Error(`No "${theme}" theme in ${dir}; it has ${files.join(', ')}`)
  }

  const contents = [...other, ...chosen].map((file) => {
    try {
      return JSON.parse(readFileSync(join(dir, file), 'utf8'))
    } catch (error) {
      throw new Error(
        `${join(dir, file)}: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
  })
  try {
    return indexTokens(contents, { theme })
  } catch (error) {
    throw new Error(
      `--tokens: ${error instanceof Error ? error.message : String(error)} in ${dir}`,
    )
  }
}
