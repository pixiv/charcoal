import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgViewOutline = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 14 12"
    width={14}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M7 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M8.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M7 1Q3 1 0 6q3 5 7 5t7-5q-3-5-7-5m5.822 5C11.071 8.708 9.138 10 7 10S2.93 8.708 1.178 6C2.929 3.292 4.862 2 7 2s4.07 1.292 5.822 4"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconViewOutlineInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgViewOutline)
export default IconViewOutlineInline
