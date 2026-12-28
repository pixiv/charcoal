import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPullDown = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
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
      d="M8.586 12.586a2 2 0 0 0 0 2.828L16 22.828l7.414-7.414a2 2 0 1 0-2.828-2.828L16 17.172l-4.586-4.586a2 2 0 0 0-2.828 0"
      fill="currentColor"
    />
  </svg>
)
export const IconPullDown32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPullDown)
export default IconPullDown32
