import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPendraw = (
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
      clipRule="evenodd"
      d="M15.653 3.416a3.25 3.25 0 0 1 4.595 4.595L8.01 20.251H21a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.344-.088 1.75 1.75 0 0 1-1.397-1.993l.303-1.903a3.75 3.75 0 0 1 1.052-2.063zm3.535 1.06a1.75 1.75 0 0 0-2.475 0L4.424 16.764c-.335.336-.556.77-.63 1.239l-.303 1.902a.25.25 0 0 0 .288.285l1.89-.314a2.25 2.25 0 0 0 1.222-.628L19.188 6.95a1.75 1.75 0 0 0 0-2.475"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPenDraw: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPendraw)
export default IconPenDraw
