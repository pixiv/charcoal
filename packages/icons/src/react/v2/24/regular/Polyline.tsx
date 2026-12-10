import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPolyline = (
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
      d="M8.985 6.75a.75.75 0 0 1 .64.334l5.346 8.02L21.36 4.61a.75.75 0 0 1 1.282.78l-7 11.5a.75.75 0 0 1-1.265.026L9.03 8.896 2.64 19.39a.75.75 0 1 1-1.282-.78l7-11.5a.75.75 0 0 1 .626-.36"
      fill="currentColor"
    />
  </svg>
)
export const IconPolyline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPolyline)
export default IconPolyline
