import { useEffect, useState } from 'react'
import { addons } from 'storybook/preview-api'

const GLOBALS_UPDATED = 'globalsUpdated'

const parseBoolean = (value: unknown): boolean | undefined => {
  if (typeof value === 'boolean') {
    return value
  }
  if (typeof value === 'string') {
    if (value === 'dark') {
      return true
    }
    if (value === 'light') {
      return false
    }
  }
  return undefined
}

export const resolveIsDarkMode = (
  globals?: Record<string, unknown>,
): boolean => {
  const byDarkMode = parseBoolean(globals?.darkMode)
  if (typeof byDarkMode !== 'undefined') {
    return byDarkMode
  }
  const byTheme = parseBoolean(globals?.theme)
  if (typeof byTheme !== 'undefined') {
    return byTheme
  }
  const byColorScheme = parseBoolean(globals?.colorScheme)
  if (typeof byColorScheme !== 'undefined') {
    return byColorScheme
  }
  return false
}

export const useDarkMode = (globals?: Record<string, unknown>): boolean => {
  const channel = addons.getChannel()
  const [updatedGlobals, setUpdatedGlobals] = useState<
    Record<string, unknown> | undefined
  >(() => channel.last(GLOBALS_UPDATED)?.[0]?.globals)

  useEffect(() => {
    const onGlobalsUpdated = (event: { globals: Record<string, unknown> }) => {
      setUpdatedGlobals(event.globals)
    }
    channel.on(GLOBALS_UPDATED, onGlobalsUpdated)
    return () => {
      channel.off(GLOBALS_UPDATED, onGlobalsUpdated)
    }
  }, [channel])

  return resolveIsDarkMode(globals ?? updatedGlobals)
}
