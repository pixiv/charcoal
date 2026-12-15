import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgInfocircle = (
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
      d="M11.053 8.209a1 1 0 0 1 1-1h.011a1 1 0 1 1 0 2h-.011a1 1 0 0 1-1-1m-1.271 2.545a.75.75 0 0 1 .75-.75h1.795a.75.75 0 0 1 .75.75V15h1.473a.75.75 0 1 1 0 1.5h-4.503a.75.75 0 1 1 0-1.5h1.53v-3.496H10.53a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2M3.5 12a8.5 8.5 0 1 1 17 0 8.5 8.5 0 0 1-17 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconInfoCircle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgInfocircle)
export default IconInfoCircle
