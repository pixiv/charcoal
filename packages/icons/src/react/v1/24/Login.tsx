import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLogin = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9 3a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0h6.764l-2.211 1.105A1 1 0 0 0 14 7v10h-4a1 1 0 1 0-2 0v1a1 1 0 0 0 1 1h5v2a1 1 0 0 0 1.447.894l6-3A1 1 0 0 0 22 18V4a1 1 0 0 0-1-1zm11 14.382-4 2V7.618l4-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M7.707 7.293a1 1 0 1 0-1.414 1.414L7.586 10H3a1 1 0 0 0 0 2h4.586l-1.293 1.293a1 1 0 0 0 1.414 1.414l3-3a1 1 0 0 0 0-1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconLogin24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLogin)
export default IconLogin24
