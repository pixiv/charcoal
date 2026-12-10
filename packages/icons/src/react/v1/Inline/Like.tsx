import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLike = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 12 12"
    width={12}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M9 .75a3 3 0 0 1 3 3c0 3.967-4.663 6.963-5.767 7.617a.45.45 0 0 1-.466 0C4.663 10.713 0 7.717 0 3.75a3 3 0 0 1 3-3c1.127 0 2.34.852 3 1.918C6.66 1.602 7.874.75 9 .75"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLikeInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLike)
export default IconLikeInline
