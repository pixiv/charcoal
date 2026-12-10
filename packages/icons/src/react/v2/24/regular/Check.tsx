import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCheck = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M21.33 6.47a.75.75 0 0 1 0 1.06L10.184 18.677a1.25 1.25 0 0 1-1.768 0L2.97 13.23a.75.75 0 1 1 1.06-1.06l5.27 5.27L20.27 6.47a.75.75 0 0 1 1.06 0"
      fill="currentColor"
    />
  </svg>
)
export const IconCheck: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCheck)
export default IconCheck
