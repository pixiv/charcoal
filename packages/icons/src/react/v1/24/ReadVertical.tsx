import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgReadVertical = (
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
      d="M15.707 14.707a1 1 0 0 0-1.414-1.414L13 14.586V7a1 1 0 1 0-2 0v7.586l-1.293-1.293a1 1 0 0 0-1.414 1.414l3 3a1 1 0 0 0 .698.293"
      fill="currentColor"
    />
    <path
      d="M12.383 17.924a1 1 0 0 0 .324-.217l3-3m-3.324 3.217a1 1 0 0 1-.374.076Z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconReadVertical24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgReadVertical)
export default IconReadVertical24
