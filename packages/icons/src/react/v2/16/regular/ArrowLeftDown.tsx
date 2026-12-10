import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowleftDown = (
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
      d="M9.333 1.75a2.75 2.75 0 0 0-2.75 2.75v7.19L4.197 9.302a.75.75 0 1 0-1.06 1.06l3.666 3.667a.75.75 0 0 0 1.06 0l3.667-3.666a.75.75 0 0 0-1.06-1.061l-2.387 2.386V4.5c0-.69.56-1.25 1.25-1.25H11a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowLeftDown16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowleftDown)
export default IconArrowLeftDown16
