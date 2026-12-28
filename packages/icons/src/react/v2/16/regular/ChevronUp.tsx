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
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      d="M14.03 10.78a.75.75 0 0 1-1.06 0L8 5.81l-4.97 4.97a.75.75 0 1 1-1.06-1.06l5.5-5.5a.75.75 0 0 1 1.06 0l5.5 5.5a.75.75 0 0 1 0 1.06"
      fill="currentColor"
    />
  </svg>
)
export const IconChevronUp16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChevronup)
export default IconChevronUp16
