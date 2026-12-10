import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgMask = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.45 3A3.45 3.45 0 0 0 3 6.45v11.1A3.45 3.45 0 0 0 6.45 21h11.1A3.45 3.45 0 0 0 21 17.55V6.45A3.45 3.45 0 0 0 17.55 3zM12 17.8a5.8 5.8 0 1 0 0-11.6 5.8 5.8 0 0 0 0 11.6"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconMaskSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMask)
export default IconMaskSolid
