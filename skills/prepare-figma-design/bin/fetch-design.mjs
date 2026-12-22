#!/usr/bin/env node
/**
 * Turns a Figma design link into the structure to build and the materials to build it
 * from: no Dev Mode seat, only a read-only personal access token. Dev Mode's MCP
 * splits a design across three payloads and needs a paid seat; the REST API returns the
 * whole node tree to anyone with a personal token.
 *
 * The token comes from `FIGMA_TOKEN` in the environment, never from the command line,
 * where it would be kept in shell history.
 *
 *   node fetch-design.mjs \
 *     --url https://www.figma.com/design/<key>/<name>?node-id=36-6258 \
 *     --tokens node_modules/@charcoal-ui/theme/src/json \
 *     --assets design/assets
 *
 * See SKILL.md for what the output means and what it deliberately leaves out.
 */
import { realpathSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { pathToFileURL } from 'node:url'
import { downloadAssets, fetchNode, nodeId, parseUrl } from './figma.mjs'
import { figAssets, readFig } from './fig.mjs'
import { describeFigma, imageRefs } from './figma-describe.mjs'
import { loadTokens } from './load-tokens.mjs'

// Comparing basenames made any importer called `pack.mjs` run as the CLI and exit.
// Node realpaths the entry module, so a `bin` symlink has to be resolved to match.
const mainUrl = (() => {
  try {
    return pathToFileURL(realpathSync(resolve(process.argv[1] ?? ''))).href
  } catch {
    return undefined
  }
})()
const isCli = mainUrl !== undefined && import.meta.url === mainUrl
/** @type {{ url?: string, fig?: string, node?: string, tokens?: string, theme?: string, assets?: string, spec?: string }} */
let args = {}
/** @type {string | undefined} */
let argError
if (isCli) {
  try {
    ;({ values: args } = parseArgs({
      options: {
        url: { type: 'string' },
        fig: { type: 'string' },
        node: { type: 'string' },
        tokens: { type: 'string' },
        theme: { type: 'string' },
        assets: { type: 'string' },
        spec: { type: 'string' },
      },
      strict: true,
    }))
  } catch (error) {
    argError = error instanceof Error ? error.message : String(error)
  }
}
// A .fig carries the design and its bitmaps, so that route needs no credential at all.
const fromFig = args.fig !== undefined
if (
  isCli &&
  (argError ||
    (!args.url && !fromFig) ||
    (args.url && fromFig) ||
    (!fromFig && !process.env.FIGMA_TOKEN))
) {
  if (argError) {
    console.error(argError)
  }
  if (args.url && fromFig) {
    console.error(
      'Give --url or --fig, not both: they are two ways to the same design.',
    )
  }
  console.error(
    'Usage: fetch-design.mjs (--url <figma url> | --fig <file.fig>)' +
      ' [--tokens <dir>] [--theme light|dark] [--assets <dir>] [--spec <path>]',
  )
  console.error(
    "--url reads the design over Figma's REST API. Set FIGMA_TOKEN in the" +
      ' environment; create one at Figma > Settings > Security > Personal access' +
      ' tokens. Read-only scope is enough; no Dev Mode seat is required.',
  )
  console.error(
    '--fig reads a local export (File > Save local copy) and needs no token,' +
      ' no network and no access to the original file. Name the frame with' +
      " --node 110-8609, which is the node-id from the design's link.",
  )
  process.exit(1)
}
// Always a real URL under `isCli`: the guard above exits when it is missing.
const designUrl = args.url ?? ''

const NOT_DOWNLOADED = '(not downloaded — rerun with --assets)'

if (isCli) {
  try {
    const figPath = args.fig
    const { key, node: target } = figPath
      ? { key: '', node: args.node && nodeId(args.node) }
      : parseUrl(designUrl)
    if (figPath && !target) {
      throw new Error(
        'Give --node <id> with --fig: a .fig holds the whole file, so there is no' +
          " one frame to default to. The id is the node-id in the design's link.",
      )
    }
    // Read the tokens first: a mistyped --tokens or --theme should fail before the
    // design is read, not after.
    const tokens = loadTokens(args.tokens, args.theme ?? 'light')
    const { document, components } = figPath
      ? readFig(figPath, target)
      : await fetchNode(key, target)
    const assetDir = args.assets
    const refs = imageRefs(document)
    const files = !assetDir
      ? new Map()
      : figPath
        ? figAssets(figPath, refs, assetDir)
        : await downloadAssets(key, refs, assetDir)
    const assets = new Map(
      refs.map((ref) => [ref, files.get(ref) ?? NOT_DOWNLOADED]),
    )
    const { markdown, spec } = describeFigma({
      document,
      components,
      tokens,
      assets,
    })

    process.stdout.write(markdown)
    if (args.spec) {
      await writeFile(args.spec, `${JSON.stringify(spec, null, 2)}\n`)
    }
  } catch (error) {
    // The audience for this is someone with a mistyped flag, not a stack trace — but
    // `fetch` reports every network failure as the single word "fetch failed" and puts
    // the reason that would actually help in `cause`.
    const failure = error instanceof Error ? error : new Error(String(error))
    const cause =
      /** @type {{ message?: string, code?: string } | undefined} */ (
        failure.cause
      )
    const why = cause?.message ?? cause?.code
    console.error(why ? `${failure.message}: ${why}` : failure.message)
    if (process.env.DEBUG) {
      console.error(failure.stack)
    }
    process.exit(1)
  }
}
