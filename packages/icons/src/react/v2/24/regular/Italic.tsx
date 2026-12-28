import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgItalic = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9.25 3.752a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-2.874l-2.727 14.996H14a.75.75 0 0 1 0 1.5H7a.75.75 0 1 1 0-1.5h2.874l2.727-14.996H10a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconItalic: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgItalic)
export default IconItalic
