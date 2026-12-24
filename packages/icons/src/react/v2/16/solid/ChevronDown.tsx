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
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      d="M2.196 5.196a1.136 1.136 0 0 1 1.608 0L8 9.393l4.197-4.197a1.136 1.136 0 1 1 1.607 1.608l-5 5a1.136 1.136 0 0 1-1.608 0l-5-5a1.136 1.136 0 0 1 0-1.608"
      fill="currentColor"
    />
  </svg>
)
export const IconChevronDownSolid16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChevrondown)
export default IconChevronDownSolid16
