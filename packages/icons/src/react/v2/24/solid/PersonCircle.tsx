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
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 7.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m4.012 7.305A8.49 8.49 0 0 1 12 20.5a8.49 8.49 0 0 1-7.012-3.695A14.44 14.44 0 0 1 12 15c2.544 0 4.934.655 7.012 1.805"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPersonCircleSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPersoncircle)
export default IconPersonCircleSolid
