import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCommentOutline = (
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
      clipRule="evenodd"
      d="m4.648 17.192-.451 3.611 4.252-.531a9 9 0 1 0-3.801-3.08M12 19a7 7 0 0 1-3.223-.785L6.5 18.5l.236-1.886A7 7 0 1 1 12 19"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCommentOutline24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCommentOutline)
export default IconCommentOutline24
