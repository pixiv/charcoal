import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRoll = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6 13.586V12a6 6 0 0 1 8.854-5.28 1 1 0 0 0 .953-1.758A8 8 0 0 0 4 12v1.586l-1.293-1.293a1 1 0 0 0-1.414 1.414L5 17.414l3.707-3.707a1 1 0 0 0-1.414-1.414zm1.79 4.096a1 1 0 0 0 .403 1.356A8 8 0 0 0 20 12v-1.586l1.293 1.293a1 1 0 1 0 1.414-1.414L19 6.586l-3.707 3.707a1 1 0 0 0 1.414 1.414L18 10.414V12a6 6 0 0 1-8.854 5.28 1 1 0 0 0-1.356.402"
      fill="currentColor"
    />
  </svg>
)
export const IconRoll24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRoll)
export default IconRoll24
