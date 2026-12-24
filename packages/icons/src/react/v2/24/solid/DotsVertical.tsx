import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDotsvertical = (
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
      d="M10 5.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0m0 6.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0m0 6.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0"
      fill="currentColor"
    />
  </svg>
)
export const IconDotsVerticalSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDotsvertical)
export default IconDotsVerticalSolid
