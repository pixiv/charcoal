import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgChevrondown = (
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
      d="M4.68 8.43a1.16 1.16 0 0 1 1.64 0L12 14.107l5.68-5.679a1.16 1.16 0 1 1 1.64 1.642l-6.5 6.5a1.16 1.16 0 0 1-1.64 0l-6.5-6.5a1.16 1.16 0 0 1 0-1.642"
      fill="currentColor"
    />
  </svg>
)
export const IconChevronDownSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChevrondown)
export default IconChevronDownSolid
