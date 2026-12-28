import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTextAligncenter = (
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
      d="M3.004 4.753a.75.75 0 0 1 .75-.75h16.492a.75.75 0 0 1 0 1.5H3.754a.75.75 0 0 1-.75-.75m4.123 4.832a.75.75 0 0 1 .75-.75h8.246a.75.75 0 0 1 0 1.5H7.877a.75.75 0 0 1-.75-.75m-4.123 4.83a.75.75 0 0 1 .75-.75h16.492a.75.75 0 0 1 0 1.5H3.754a.75.75 0 0 1-.75-.75m4.123 4.832a.75.75 0 0 1 .75-.75h8.246a.75.75 0 0 1 0 1.5H7.877a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconTextAlignCenter: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTextAligncenter)
export default IconTextAlignCenter
