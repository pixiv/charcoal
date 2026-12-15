import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCommentOff = (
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
      clipRule="evenodd"
      d="m6.393 26.607 4.839-.691A10.96 10.96 0 0 0 16 27c6.075 0 11-4.925 11-11S22.075 5 16 5 5 9.925 5 16c0 2.357.741 4.541 2.004 6.331zM16 25c-1.604 0-3.11-.42-4.414-1.155l-2.836.405.353-2.468A9 9 0 1 1 16 25"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCommentOff32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCommentOff)
export default IconCommentOff32
