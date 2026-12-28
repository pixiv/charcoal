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
      d="M14.492 4.76a1.25 1.25 0 0 0-1.984-1.52L2.241 16.63c-1.135 1.48-.08 3.619 1.786 3.619H21a1.25 1.25 0 0 0 0-2.5h-7.15a9.24 9.24 0 0 0-3.904-7.06zm-6.069 7.917-3.89 5.073h6.812a6.75 6.75 0 0 0-2.922-5.073"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAngleSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAngle)
export default IconAngleSolid
