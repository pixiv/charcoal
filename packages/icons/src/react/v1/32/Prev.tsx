import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPrev = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M14.657 16l4.586 4.586a2 2 0 11-2.829 2.828L9 16l7.414-7.414a2 2 0 112.829 2.828L14.657 16z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPrev32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPrev)
export default IconPrev32
