import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowup = (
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
      d="M17.68 11.57a1.16 1.16 0 0 0 1.64-1.64l-6.5-6.5a1.16 1.16 0 0 0-1.64 0l-6.5 6.5a1.16 1.16 0 0 0 1.64 1.64l4.43-4.428V19.75a1.25 1.25 0 0 0 2.5 0V7.141z"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowUpSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowup)
export default IconArrowUpSolid
