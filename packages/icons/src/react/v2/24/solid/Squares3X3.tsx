import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSquares3X3 = (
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
      d="M4.754 3.003a1.75 1.75 0 0 0-1.75 1.75V6.25c0 .966.784 1.75 1.75 1.75h1.5a1.75 1.75 0 0 0 1.75-1.75V4.753a1.75 1.75 0 0 0-1.75-1.75zm6.496 0a1.75 1.75 0 0 0-1.75 1.75V6.25c0 .966.784 1.75 1.75 1.75h1.5a1.75 1.75 0 0 0 1.75-1.75V4.753a1.75 1.75 0 0 0-1.75-1.75zm4.746 1.75c0-.967.783-1.75 1.75-1.75h1.5c.966 0 1.75.783 1.75 1.75V6.25A1.75 1.75 0 0 1 19.246 8h-1.5a1.75 1.75 0 0 1-1.75-1.75zM4.754 9.501a1.75 1.75 0 0 0-1.75 1.75v1.497c0 .967.784 1.75 1.75 1.75h1.5a1.75 1.75 0 0 0 1.75-1.75v-1.496a1.75 1.75 0 0 0-1.75-1.75zM9.5 11.252c0-.967.784-1.75 1.75-1.75h1.5c.967 0 1.75.783 1.75 1.75v1.496a1.75 1.75 0 0 1-1.75 1.75h-1.5a1.75 1.75 0 0 1-1.75-1.75zm8.246-1.751a1.75 1.75 0 0 0-1.75 1.75v1.497c0 .967.783 1.75 1.75 1.75h1.5a1.75 1.75 0 0 0 1.75-1.75v-1.496a1.75 1.75 0 0 0-1.75-1.75zM3.004 17.75c0-.967.784-1.75 1.75-1.75h1.5c.967 0 1.75.783 1.75 1.75v1.496a1.75 1.75 0 0 1-1.75 1.75h-1.5a1.75 1.75 0 0 1-1.75-1.75zM11.25 16a1.75 1.75 0 0 0-1.75 1.75v1.496c0 .967.784 1.75 1.75 1.75h1.5a1.75 1.75 0 0 0 1.75-1.75V17.75A1.75 1.75 0 0 0 12.75 16zm4.746 1.75c0-.967.783-1.75 1.75-1.75h1.5c.966 0 1.75.783 1.75 1.75v1.496a1.75 1.75 0 0 1-1.75 1.75h-1.5a1.75 1.75 0 0 1-1.75-1.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconSquares3X3Solid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSquares3X3)
export default IconSquares3X3Solid
