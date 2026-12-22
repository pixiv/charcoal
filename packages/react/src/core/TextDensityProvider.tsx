import React, {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  type ForwardedRef,
  type JSX,
  type ReactNode,
} from 'react'
import { useClassNames } from '../_lib/useClassNames'

export type TextDensity = 'compact' | 'default' | 'cozy'

export type TextDensityProviderProps<T extends React.ElementType = 'div'> = {
  density: TextDensity
  children?: ReactNode
  /**
   * The component used for root element.
   * @type T extends React.ElementType = 'div'
   */
  component?: T
} & Omit<React.ComponentPropsWithRef<T>, 'children'>

type RenderProps = {
  density: TextDensity
  component?: React.ElementType
  className?: string
}

const TextDensityContext = createContext<TextDensity | undefined>(undefined)

const toClassName = (density: TextDensity) => `ch-text-dn-${density}`

/**
 * 内側のテキスト密度を切り替える。入れ子にすると一番内側の指定が使われる。
 * 密度のクラスを付けた要素（既定は `div`、`component` で変えられる）で子を囲む。
 * Design Token 2.0（`.ch-token-v2` の内側）でだけ効き、1.0 では何も変わらない。
 *
 * @example
 * ```tsx
 * <TextDensityProvider density="default" component="main">
 *   <h1>検索</h1>
 *   <TextDensityProvider density="compact" component="section">
 *     検索結果
 *   </TextDensityProvider>
 * </TextDensityProvider>
 * ```
 */
export const TextDensityProvider = forwardRef(function TextDensityProvider(
  { density, component, className, ...props }: RenderProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const Component = useMemo(() => component ?? 'div', [component])
  const classNames = useClassNames(toClassName(density), className)

  return (
    <TextDensityContext.Provider value={density}>
      <Component {...props} ref={ref} className={classNames} />
    </TextDensityContext.Provider>
  )
}) as <T extends React.ElementType = 'div'>(
  p: 'div' extends T
    ? TextDensityProviderProps<'div'>
    : TextDensityProviderProps<T> & {
        component: T
      },
) => JSX.Element

/** ポータル先には CSS 変数が継承されないので、ポータルの根に付け直すクラス名を返す */
export function useTextDensityClassName() {
  const density = useContext(TextDensityContext)
  return density === undefined ? undefined : toClassName(density)
}
