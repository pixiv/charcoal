import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHistory = (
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
      d="M7.255 6.787a7.375 7.375 0 1 1-1.87 7.262 1.125 1.125 0 0 0-2.162.624c1.159 4.014 4.86 6.952 9.25 6.952a9.625 9.625 0 1 0-6.81-16.429 34 34 0 0 0-1.538 1.671V5.75a1.125 1.125 0 0 0-2.25 0V10c0 .621.504 1.125 1.125 1.125h4.25a1.125 1.125 0 0 0 0-2.25H5.368a36 36 0 0 1 1.887-2.088"
      fill="currentColor"
    />
    <path
      d="M12.875 9.5a1.125 1.125 0 0 0-2.25 0v4c0 .621.504 1.125 1.125 1.125h4a1.125 1.125 0 0 0 0-2.25h-2.875z"
      fill="currentColor"
    />
  </svg>
)
export const IconHistorySolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHistory)
export default IconHistorySolid
