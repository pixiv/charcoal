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
      d="M20.25 5.25c-8.284 0-15 6.716-15 15a1.25 1.25 0 1 1-2.5 0c0-9.665 7.835-17.5 17.5-17.5a1.25 1.25 0 1 1 0 2.5"
      fill="currentColor"
    />
  </svg>
)
export const IconCurveSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCurve)
export default IconCurveSolid
