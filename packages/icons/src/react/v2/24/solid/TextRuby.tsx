import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTextRuby = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={24}
    viewBox="0 0 24 24"
    width={24}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M10.006 1.627a1.125 1.125 0 1 0 0 2.25h1.042a1.12 1.12 0 0 0-.418.875c0 1.029-.54 1.869-1.214 2.301a1.125 1.125 0 0 0-.106 1.818H4.754a1.125 1.125 0 0 0 0 2.25h3.73v1.007h-1.98a2.125 2.125 0 0 0-2.125 2.125v2.783c0 1.174.952 2.125 2.125 2.125h1.978v.963h-3.73a1.125 1.125 0 1 0 0 2.25h14.493a1.125 1.125 0 0 0 0-2.25h-3.73v-.963h1.972a2.125 2.125 0 0 0 2.125-2.125v-2.783a2.125 2.125 0 0 0-2.125-2.125h-1.971v-1.007h3.73a1.125 1.125 0 0 0 0-2.25h-8.502a4.94 4.94 0 0 0 1.82-2.349c.362.362.939.44 1.391.156a5.7 5.7 0 0 0 1.849-1.907c.387-.65.652-1.388.652-2.019 0-.62-.504-1.125-1.125-1.125zm2.873 3.067a1.12 1.12 0 0 0-.417-.817h1.24c-.216.3-.492.587-.823.817m-2.146 7.434v-1.007h2.534v1.007zm0 2.25h2.534v2.533h-2.534zm6.63 2.533h-1.846v-2.533h1.846zm-6.63 2.25h2.534v.963h-2.534zm-2.25-4.783v2.533H6.63v-2.533z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTextRubySolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTextRuby)
export default IconTextRubySolid
