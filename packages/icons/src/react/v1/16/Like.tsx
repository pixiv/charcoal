import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLike = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M11 2.75a3 3 0 0 1 3 3c0 3.967-4.663 6.963-5.767 7.617a.45.45 0 0 1-.466 0C6.663 12.713 2 9.717 2 5.75a3 3 0 0 1 3-3c1.127 0 2.34.852 3 1.918.66-1.066 1.874-1.918 3-1.918"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLike16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLike)
export default IconLike16
