import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowleftDown = (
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
      d="M9.333 1.25a3.25 3.25 0 0 0-3.25 3.25v5.982L4.551 8.95a1.25 1.25 0 0 0-1.768 1.768l3.666 3.667a1.25 1.25 0 0 0 1.768 0l3.667-3.667a1.25 1.25 0 0 0-1.768-1.768l-1.533 1.533V4.5a.75.75 0 0 1 .75-.75H11a1.25 1.25 0 0 0 0-2.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowLeftDownSolid16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowleftDown)
export default IconArrowLeftDownSolid16
