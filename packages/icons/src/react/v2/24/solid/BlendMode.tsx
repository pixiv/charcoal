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
      d="M8.274 8.323a6.604 6.604 0 1 0 0 13.208 6.604 6.604 0 0 0 0-13.208m7.451 0a6.604 6.604 0 1 0 0 13.208 6.604 6.604 0 0 0 0-13.208M12 2.468a6.604 6.604 0 1 0 0 13.209 6.604 6.604 0 0 0 0-13.209"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBlendModeSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBlendMode)
export default IconBlendModeSolid
