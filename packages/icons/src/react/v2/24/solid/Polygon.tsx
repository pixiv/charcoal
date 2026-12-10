import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPolygon = (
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
      d="M14.204 2.675a3.75 3.75 0 0 0-4.408 0L3.813 7.022a3.75 3.75 0 0 0-1.362 4.193l2.285 7.033a3.75 3.75 0 0 0 3.566 2.591h7.396a3.75 3.75 0 0 0 3.566-2.59l2.285-7.034a3.75 3.75 0 0 0-1.362-4.193z"
      fill="currentColor"
    />
  </svg>
)
export const IconPolygonSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPolygon)
export default IconPolygonSolid
