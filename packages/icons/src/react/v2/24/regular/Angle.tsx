import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAngle = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.095 4.456a.75.75 0 0 0-1.19-.912L2.638 16.935c-.883 1.152-.062 2.815 1.389 2.815H21a.75.75 0 0 0 0-1.5h-7.636a8.74 8.74 0 0 0-4.141-7.439zm-5.79 7.553-4.477 5.839a.25.25 0 0 0 .199.402h7.837a7.25 7.25 0 0 0-3.559-6.241"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAngle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAngle)
export default IconAngle
