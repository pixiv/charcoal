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
      d="M18.47 12.53a.75.75 0 1 0 1.06-1.06l-7-7a.75.75 0 0 0-1.061 0l-7 7a.75.75 0 1 0 1.061 1.06l5.72-5.72V20a.75.75 0 0 0 1.5 0V6.81z"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowUp: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowup)
export default IconArrowUp
