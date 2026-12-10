import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowLeft = (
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
      d="M4 12l6.707-6.707a1 1 0 111.414 1.414L7.828 11H19a1 1 0 110 2H7.828l4.293 4.293a1 1 0 01-1.414 1.414L4 12z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArrowLeft24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowLeft)
export default IconArrowLeft24
