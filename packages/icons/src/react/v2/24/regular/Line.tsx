import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLine = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M20.311 3.75a.75.75 0 0 1 0 1.061l-15.5 15.5a.75.75 0 1 1-1.06-1.06l15.5-15.5a.75.75 0 0 1 1.06 0"
      fill="currentColor"
    />
  </svg>
)
export const IconLine: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLine)
export default IconLine
