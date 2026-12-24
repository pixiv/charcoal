import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowleftsquare = (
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
      d="M3 6.45A3.45 3.45 0 0 1 6.45 3h11.1A3.45 3.45 0 0 1 21 6.45v11.1A3.45 3.45 0 0 1 17.55 21H6.45A3.45 3.45 0 0 1 3 17.55zm5.81 4.8 2.22-2.22a.75.75 0 1 0-1.06-1.06l-3.5 3.5a.75.75 0 0 0 0 1.06l3.5 3.5a.75.75 0 1 0 1.06-1.06l-2.219-2.22h8.138a.75.75 0 1 0 0-1.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArrowLeftSquareSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowleftsquare)
export default IconArrowLeftSquareSolid
