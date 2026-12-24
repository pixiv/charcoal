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
      d="M6.75 3.25A3.75 3.75 0 0 0 3 7v1.953h18V7a3.75 3.75 0 0 0-3.75-3.75zM21 10.453H3v6.797A3.75 3.75 0 0 0 6.75 21h10.5A3.75 3.75 0 0 0 21 17.25zM8.75 1.8a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0zm8 0a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCalendarSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCalendar)
export default IconCalendarSolid
