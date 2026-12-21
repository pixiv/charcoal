import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLikeOff = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={14}
    viewBox="0 0 14 14"
    width={14}
    ref={ref}
    {...props}
  >
    <path
      d="M7 2.343C7.849 1.526 8.942 1 10 1a4 4 0 0 1 4 4c0 3.353-2.144 6.19-6.27 8.49a1.5 1.5 0 0 1-1.46 0C2.144 11.19 0 8.353 0 5a4 4 0 0 1 4-4c1.058 0 2.151.526 3 1.343"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M10 2c-1.126 0-2.34.852-3 1.918C6.34 2.852 5.127 2 4 2a3 3 0 0 0-3 3q0 4.408 5.757 7.616a.5.5 0 0 0 .486 0Q13 9.408 13 5a3 3 0 0 0-3-3"
      fill="#fff"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLikeOffInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLikeOff)
export default IconLikeOffInline
