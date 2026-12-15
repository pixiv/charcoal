import {
  FigmaResponse,
  resolveValue,
  Variable,
  VariableCollection,
} from './figma'

const createVariableMap = (res: FigmaResponse) => {
  const map = new Map<string, Variable>()
  Object.entries(res.meta.variables).forEach(([key, it]) => {
    map.set(key, it)
  })
  return map
}

const createVariableCollectionMap = (res: FigmaResponse) => {
  const map = new Map<string, VariableCollection>()
  Object.entries(res.meta.variableCollections).forEach(([key, it]) =>
    map.set(key, it),
  )
  return map
}

const getModeId = (
  collection: VariableCollection,
  modeName: string | undefined,
  strict: boolean,
) => {
  if (modeName === undefined) return collection.defaultModeId
  const mode = collection.modes.find((it) => it.name === modeName)
  if (strict && !mode) {
    throw new Error(`Collection "${collection.name}" has no mode "${modeName}"`)
  }
  return mode?.modeId ?? collection.defaultModeId
}

// if specify "variable-collection-name", only filter that variable collection
// if not specified, only filter not remotes
const isTargetCollection = (
  collection: VariableCollection,
  variableCollectionNames: string[] | (string | number)[],
) => {
  if (variableCollectionNames.length != 0) {
    return (
      variableCollectionNames.includes(collection.name) && !collection.remote
    )
  }
  return !collection.remote
}

export const createToken = (
  res: FigmaResponse,
  variableCollectionNames: string[] | (string | number)[],
  modeName?: string,
  strict = false,
) => {
  const variableMap = createVariableMap(res)
  const variableCollectionMap = createVariableCollectionMap(res)
  const collections = Object.values(res.meta.variableCollections).filter((it) =>
    isTargetCollection(it, variableCollectionNames),
  )

  if (strict) {
    const missing = variableCollectionNames.filter(
      (name) => !collections.some((collection) => collection.name === name),
    )
    if (missing.length > 0) {
      throw new Error(
        `Missing Figma variable collections: ${missing.join(', ')}`,
      )
    }
  }

  return collections
    .map((collection) => {
      const modeId = getModeId(collection, modeName, strict)
      const variables = collection.variableIds
        .filter((it) => strict || variableMap.has(it))
        .map((it) => {
          const v = variableMap.get(it)

          if (!v) throw new Error(`can't find variable: ${it}`)

          try {
            if (strict && v.valuesByMode[modeId] == null) {
              throw new Error(
                `Variable "${v.name}" has no value for mode "${modeName ?? modeId}"`,
              )
            }
            const value = resolveValue(
              variableCollectionMap,
              variableMap,
              v.resolvedType,
              v,
              modeId,
            )
            return {
              [v.name]: {
                value,
              },
            }
          } catch (e) {
            if (strict) throw e
            if (e instanceof Error) {
              // eslint-disable-next-line no-console
              console.warn(`[warn]: ${e.message}`)
            }
            return undefined
          }
        })
        .filter(
          (
            it,
          ): it is {
            [x: string]: {
              value: string
            }
          } => it !== undefined,
        )
        .reduce((prev, current) => ({
          ...prev,
          ...current,
        }))

      return { [collection.name]: variables }
    })
    .reduce<{ [key: string]: object }>(
      (prev, current) => ({
        ...prev,
        ...current,
      }),
      {},
    )
}
