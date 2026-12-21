import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSquaredash = (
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
      d="M3.001 6.501a.75.75 0 0 0 1.5 0 2 2 0 0 1 2-2 .75.75 0 1 0 0-1.5 3.5 3.5 0 0 0-3.5 3.5m0 11.002a.75.75 0 0 1 1.5 0 2 2 0 0 0 2 2 .75.75 0 0 1 0 1.5 3.5 3.5 0 0 1-3.5-3.5m17.206-.75a.75.75 0 0 1 .75.75 3.5 3.5 0 0 1-3.5 3.5.75.75 0 1 1 0-1.5 2 2 0 0 0 2-2 .75.75 0 0 1 .75-.75M21 6.501a.75.75 0 0 1-1.5 0 2 2 0 0 0-2-2 .75.75 0 0 1 0-1.5 3.5 3.5 0 0 1 3.5 3.5M3.751 8.74a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75M21 9.49a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0zm-5.75-5.739a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75m-.765 17.252a.75.75 0 0 0 0-1.5h-1a.75.75 0 1 0 0 1.5zM3.751 12.736a.75.75 0 0 1 .75.75v1a.75.75 0 1 1-1.5 0v-1a.75.75 0 0 1 .75-.75m17.206.75a.75.75 0 0 0-1.5 0v1a.75.75 0 1 0 1.5 0zM11.25 3.751a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75m-.736 17.252a.75.75 0 0 0 0-1.5h-1a.75.75 0 0 0 0 1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconSquareDash: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSquaredash)
export default IconSquareDash
