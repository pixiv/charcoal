import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSliders = (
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
      d="M13.354 4.5H3.75a.75.75 0 0 0 0 1.5h9.604a2.751 2.751 0 0 0 5.293 0h1.603a.75.75 0 0 0 0-1.5h-1.604a2.751 2.751 0 0 0-5.292 0m1.396.75a1.25 1.25 0 1 1 2.5 0 1.25 1.25 0 0 1-2.5 0m-9.396 6H3.75a.75.75 0 0 0 0 1.5h1.604a2.751 2.751 0 0 0 5.292 0h9.604a.75.75 0 0 0 0-1.5h-9.603a2.751 2.751 0 0 0-5.293 0M9.25 12a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0m-5.5 6a.75.75 0 0 0 0 1.5h6.604a2.751 2.751 0 0 0 5.293 0h4.603a.75.75 0 0 0 0-1.5h-4.603a2.751 2.751 0 0 0-5.293 0zm9.25-.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSliders: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSliders)
export default IconSliders
