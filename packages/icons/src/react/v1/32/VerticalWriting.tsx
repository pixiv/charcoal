import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgVerticalWriting = (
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
      d="M25.333 6.667a1.333 1.333 0 0 0-2.666 0v18.666a1.333 1.333 0 1 0 2.666 0zm-5.333 0a1.333 1.333 0 1 0-2.667 0v10.666a1.333 1.333 0 1 0 2.667 0zm-6.667-1.334c.736 0 1.333.597 1.333 1.334v18.666a1.333 1.333 0 1 1-2.666 0V6.667c0-.737.597-1.334 1.333-1.334m-4 1.334a1.333 1.333 0 1 0-2.666 0v10.666a1.333 1.333 0 1 0 2.666 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconVerticalWriting32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgVerticalWriting)
export default IconVerticalWriting32
