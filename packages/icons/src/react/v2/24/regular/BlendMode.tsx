import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBlendMode = (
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
      d="M5.396 8.981a6.604 6.604 0 0 1 13.208 0A6.605 6.605 0 1 1 12 20.381a6.604 6.604 0 1 1-6.604-11.4m1.536-.522a5.105 5.105 0 0 1 10.136 0A6.63 6.63 0 0 0 12 9.473 6.63 6.63 0 0 0 6.932 8.46m10.09 1.53a5.1 5.1 0 0 0-3.844.514 6.6 6.6 0 0 1 1.524 2.9 5.1 5.1 0 0 0 2.32-3.414m-2.144 5.03a6.62 6.62 0 0 0 3.55-4.423 5.104 5.104 0 0 1-5.25 8.755 6.58 6.58 0 0 0 1.7-4.332m-1.581-1.008A5.1 5.1 0 0 0 12 11.438a5.1 5.1 0 0 0-1.297 2.573 5.1 5.1 0 0 0 2.594 0m-2.64 1.53a6.6 6.6 0 0 0 2.685 0A5.1 5.1 0 0 1 12 18.416a5.1 5.1 0 0 1-1.342-2.876m-1.535-.523a6.58 6.58 0 0 0 1.7 4.333 5.104 5.104 0 0 1-5.25-8.755 6.62 6.62 0 0 0 3.55 4.423m.176-1.614a5.1 5.1 0 0 1-2.32-3.415 5.1 5.1 0 0 1 3.844.514 6.6 6.6 0 0 0-1.524 2.9"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBlendMode: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBlendMode)
export default IconBlendMode
