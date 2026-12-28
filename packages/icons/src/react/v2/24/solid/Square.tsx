import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSquare = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3 6.45A3.45 3.45 0 0 1 6.45 3h11.1A3.45 3.45 0 0 1 21 6.45v11.1A3.45 3.45 0 0 1 17.55 21H6.45A3.45 3.45 0 0 1 3 17.55z"
      fill="currentColor"
    />
  </svg>
)
export const IconSquareSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSquare)
export default IconSquareSolid
