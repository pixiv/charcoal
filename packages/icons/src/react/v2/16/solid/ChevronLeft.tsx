import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgChevronleft = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      d="M11.134 1.616a1.25 1.25 0 0 1 0 1.768L6.518 8l4.616 4.616a1.25 1.25 0 0 1-1.768 1.768l-5.5-5.5a1.25 1.25 0 0 1 0-1.768l5.5-5.5a1.25 1.25 0 0 1 1.768 0"
      fill="currentColor"
    />
  </svg>
)
export const IconChevronLeftSolid16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChevronleft)
export default IconChevronLeftSolid16
