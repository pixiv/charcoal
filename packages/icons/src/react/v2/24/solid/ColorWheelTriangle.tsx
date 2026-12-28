import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgColorWheeltriangle = (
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
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2M8.625 18.712 19.5 12.433a.5.5 0 0 0 0-.866L8.625 5.288a.5.5 0 0 0-.75.433V18.28a.5.5 0 0 0 .75.433"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconColorWheelTriangleSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgColorWheeltriangle)
export default IconColorWheelTriangleSolid
