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
      d="M2.504 4.753c0-.69.56-1.25 1.25-1.25h16.492a1.25 1.25 0 1 1 0 2.5H3.754c-.69 0-1.25-.56-1.25-1.25m4.123 4.832c0-.69.56-1.25 1.25-1.25h8.246a1.25 1.25 0 1 1 0 2.5H7.877c-.69 0-1.25-.56-1.25-1.25m-4.123 4.83c0-.69.56-1.25 1.25-1.25h16.492a1.25 1.25 0 0 1 0 2.5H3.754c-.69 0-1.25-.56-1.25-1.25m4.123 4.832c0-.69.56-1.25 1.25-1.25h8.246a1.25 1.25 0 1 1 0 2.5H7.877c-.69 0-1.25-.56-1.25-1.25"
      fill="currentColor"
    />
  </svg>
)
export const IconTextAlignCenterSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTextAligncenter)
export default IconTextAlignCenterSolid
