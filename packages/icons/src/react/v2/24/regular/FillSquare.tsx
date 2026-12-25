import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFillsquare = (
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
      d="M7 2.068a.75.75 0 0 1 1.06 0L15 9.007a1.54 1.54 0 0 1 0 2.177l-4.871 4.87a3.117 3.117 0 0 1-4.409 0l-2.965-2.965a3.117 3.117 0 0 1 0-4.409l4.898-4.898L7 3.128a.75.75 0 0 1 0-1.06m6.939 8a.04.04 0 0 1 0 .055l-1.354 1.353H3.454a1.62 1.62 0 0 1 .362-1.735l4.898-4.898z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M17 15.62a1.578 1.578 0 1 1-3.157 0c0-.872 1.579-2.96 1.579-2.96S17 14.748 17 15.62"
      fill="currentColor"
    />
    <path
      d="M3 17.25v-1.795l1.5 1.5v.295a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25h-4.636l-1.5-1.5h6.136A3.75 3.75 0 0 1 21 6.75v10.5A3.75 3.75 0 0 1 17.25 21H6.75A3.75 3.75 0 0 1 3 17.25"
      fill="currentColor"
    />
  </svg>
)
export const IconFillSquare: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFillsquare)
export default IconFillSquare
