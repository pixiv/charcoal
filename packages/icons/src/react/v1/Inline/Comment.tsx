import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgComment = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 12 12"
    width={12}
    ref={ref}
    {...props}
  >
    <path
      d="m3.4 11.409-2.64.377.333-2.332a6 6 0 1 1 2.306 1.955"
      fill="currentColor"
    />
  </svg>
)
export const IconCommentInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgComment)
export default IconCommentInline
