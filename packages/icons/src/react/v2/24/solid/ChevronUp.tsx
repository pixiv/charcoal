import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgChevronup = (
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
      d="M19.884 15.884a1.25 1.25 0 0 1-1.768 0L12 9.768l-6.116 6.116a1.25 1.25 0 0 1-1.768-1.768l7-7a1.25 1.25 0 0 1 1.768 0l7 7a1.25 1.25 0 0 1 0 1.768"
      fill="currentColor"
    />
  </svg>
)
export const IconChevronUpSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChevronup)
export default IconChevronUpSolid
