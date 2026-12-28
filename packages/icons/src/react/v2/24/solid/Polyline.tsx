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
      d="M8.974 6.25a1.25 1.25 0 0 1 1.066.557l4.912 7.368 5.98-9.825a1.25 1.25 0 0 1 2.136 1.3l-7 11.5a1.25 1.25 0 0 1-2.108.043L9.048 9.825l-5.98 9.825a1.25 1.25 0 1 1-2.136-1.3l7-11.5a1.25 1.25 0 0 1 1.042-.6"
      fill="currentColor"
    />
  </svg>
)
export const IconPolylineSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPolyline)
export default IconPolylineSolid
