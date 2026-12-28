import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDotshorizontal = (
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
      d="M5.5 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4m6.5 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4m6.5 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4"
      fill="currentColor"
    />
  </svg>
)
export const IconDotsHorizontalSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDotshorizontal)
export default IconDotsHorizontalSolid
