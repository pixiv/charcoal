import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCheck = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={10}
    viewBox="0 0 10 10"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      d="m4 6.086 4.293-4.293a1 1 0 0 1 1.414 1.414L4 8.914 1.293 6.207a1 1 0 0 1 1.414-1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconCheckInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCheck)
export default IconCheckInline
