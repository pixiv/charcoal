import dark from '@charcoal-ui/theme/tokens/pixiv-dark.json' with { type: 'json' }
import light from '@charcoal-ui/theme/tokens/pixiv-light.json' with { type: 'json' }
import { indexTokens, type TokenFile, type Tokens } from './tokens'

type Tree = { [key: string]: Tree | string }

/** `{ text: { default: '…' } }` → `[['text/default', { value: '…' }]]`, as Style Dictionary keys it. */
function entries(tree: Tree, prefix = ''): [string, { value: string }][] {
  return Object.entries(tree).flatMap(([key, node]) =>
    typeof node === 'string'
      ? [[prefix + key, { value: node }] as [string, { value: string }]]
      : entries(node, `${prefix}${key}/`),
  )
}

const THEMES: Record<'light' | 'dark', Record<string, Tree>> = { light, dark }
const indexed = new Map<'light' | 'dark', Tokens>()

/**
 * charcoal's tokens for one theme, from the files `@charcoal-ui/theme/tokens/*` publishes:
 * already resolved to literals, and only the names an implementation should write.
 * The same object on every call, so what one description learns about the tokens is
 * there for the next.
 */
export function charcoalTokens(theme: 'light' | 'dark'): Tokens {
  let tokens = indexed.get(theme)
  if (!tokens) {
    const file: TokenFile = Object.fromEntries(
      Object.entries(THEMES[theme]).map(([category, tree]) => [
        category,
        Object.fromEntries(entries(tree)),
      ]),
    )
    tokens = indexTokens([file], { theme })
    indexed.set(theme, tokens)
  }
  return tokens
}
