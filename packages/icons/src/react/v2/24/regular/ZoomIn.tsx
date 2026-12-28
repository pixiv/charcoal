import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgZoomIn = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11 7.5a.75.75 0 0 1 .75.75v2h2a.75.75 0 0 1 0 1.5h-2v2a.75.75 0 0 1-1.5 0v-2h-2a.75.75 0 0 1 0-1.5h2v-2A.75.75 0 0 1 11 7.5"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M2.75 11a8.25 8.25 0 1 1 14.59 5.28l3.69 3.69a.75.75 0 1 1-1.06 1.06l-3.69-3.69A8.25 8.25 0 0 1 2.75 11M11 4.25a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconZoomIn: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgZoomIn)
export default IconZoomIn
