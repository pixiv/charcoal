import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgWarn = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M8.62 6.187a3.467 3.467 0 1 1 6.76 0l-1.506 6.611a1.923 1.923 0 0 1-3.748 0zm.628 12.73c0-1.497 1.256-2.669 2.751-2.669 1.496 0 2.751 1.172 2.751 2.67v.163c0 1.497-1.255 2.669-2.75 2.669s-2.752-1.172-2.752-2.67z"
      fill="currentColor"
    />
  </svg>
)
export const IconWarnSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgWarn)
export default IconWarnSolid
