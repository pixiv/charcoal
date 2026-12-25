import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCurve = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M20.25 4.75c-8.56 0-15.5 6.94-15.5 15.5a.75.75 0 0 1-1.5 0c0-9.389 7.611-17 17-17a.75.75 0 0 1 0 1.5"
      fill="currentColor"
    />
  </svg>
)
export const IconCurve: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCurve)
export default IconCurve
