import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowdownsquare = (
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
      d="M3 6.45A3.45 3.45 0 0 1 6.45 3h11.1A3.45 3.45 0 0 1 21 6.45v11.1A3.45 3.45 0 0 1 17.55 21H6.45A3.45 3.45 0 0 1 3 17.55zm9-.149a.75.75 0 0 1 .75.75v8.388l2.22-2.22a.75.75 0 1 1 1.06 1.061l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06l2.22 2.22V7.05A.75.75 0 0 1 12 6.3"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArrowDownSquareSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowdownsquare)
export default IconArrowDownSquareSolid
