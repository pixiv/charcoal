import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPersoncircle = (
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
      d="M8.25 9.5a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0M12 7.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m10-8.5a8.5 8.5 0 0 0-7.151 13.097A14.7 14.7 0 0 1 12 14.75c2.594 0 5.032.67 7.151 1.847A8.5 8.5 0 0 0 12 3.5m6.217 14.296A13.2 13.2 0 0 0 12 16.25c-2.248 0-4.364.56-6.217 1.546A8.48 8.48 0 0 0 12 20.5a8.48 8.48 0 0 0 6.217-2.704"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPersonCircle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPersoncircle)
export default IconPersonCircle
