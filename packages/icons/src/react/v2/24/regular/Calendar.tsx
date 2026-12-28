import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCalendar = (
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
      d="M8 1.05a.75.75 0 0 1 .75.75v1.45h6.5V1.8a.75.75 0 0 1 1.5 0v1.45h.5A3.75 3.75 0 0 1 21 7v10.25A3.75 3.75 0 0 1 17.25 21H6.75A3.75 3.75 0 0 1 3 17.25V7a3.75 3.75 0 0 1 3.75-3.75h.5V1.8A.75.75 0 0 1 8 1.05m7.25 3.7V5.8a.75.75 0 0 0 1.5 0V4.75h.5A2.25 2.25 0 0 1 19.5 7v1.953h-15V7a2.25 2.25 0 0 1 2.25-2.25h.5V5.8a.75.75 0 0 0 1.5 0V4.75zM4.5 10.453h15v6.797a2.25 2.25 0 0 1-2.25 2.25H6.75a2.25 2.25 0 0 1-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCalendar: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCalendar)
export default IconCalendar
