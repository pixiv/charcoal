import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCommandscircle = (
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
      d="M8.5 9.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2m4.5-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0m0 3.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1 4.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2M7.5 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0m1 4.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2m6-8a1 1 0 1 0 2 0 1 1 0 0 0-2 0m1 4.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-1 2.5a1 1 0 1 0 2 0 1 1 0 0 0-2 0"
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
export const IconCommandsCircle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCommandscircle)
export default IconCommandsCircle
