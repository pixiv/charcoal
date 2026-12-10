import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShutter = (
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
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2M5.794 6.192a8.48 8.48 0 0 1 6.521-2.686l1.28 4.777zM4.8 7.48A8.46 8.46 0 0 0 3.5 12c0 .865.13 1.7.37 2.486l5.723-5.723zm-.31 8.507a8.52 8.52 0 0 0 5.611 4.301L8.007 12.47zm7.22 4.51q.144.003.289.004a8.48 8.48 0 0 0 6.226-2.713l-7.801-2.091zm7.503-3.998A8.46 8.46 0 0 0 20.5 12c0-.865-.13-1.7-.37-2.487l-5.703 5.703zm.295-8.485a8.52 8.52 0 0 0-5.584-4.294l2.088 7.79zM11.266 9.21l2.778.745.744 2.778-2.034 2.033-2.778-.744-.744-2.778z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShutter: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShutter)
export default IconShutter
