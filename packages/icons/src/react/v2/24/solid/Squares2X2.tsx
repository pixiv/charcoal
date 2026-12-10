import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSquares2X2 = (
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
      d="M3 5.75A2.75 2.75 0 0 1 5.75 3H8.5a2.75 2.75 0 0 1 2.75 2.75V8.5a2.75 2.75 0 0 1-2.75 2.75H5.75A2.75 2.75 0 0 1 3 8.5zm0 9.75a2.75 2.75 0 0 1 2.75-2.75H8.5a2.75 2.75 0 0 1 2.75 2.75v2.75A2.75 2.75 0 0 1 8.5 21H5.75A2.75 2.75 0 0 1 3 18.25zM15.5 3a2.75 2.75 0 0 0-2.75 2.75V8.5a2.75 2.75 0 0 0 2.75 2.75h2.75A2.75 2.75 0 0 0 21 8.5V5.75A2.75 2.75 0 0 0 18.25 3zm-2.75 12.5a2.75 2.75 0 0 1 2.75-2.75h2.75A2.75 2.75 0 0 1 21 15.5v2.75A2.75 2.75 0 0 1 18.25 21H15.5a2.75 2.75 0 0 1-2.75-2.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconSquares2X2Solid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSquares2X2)
export default IconSquares2X2Solid
