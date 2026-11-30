import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowDown = (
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
      d="M12 19.414l-6.707-6.707a1 1 0 111.414-1.414L11 15.586V5a1 1 0 112 0v10.586l4.293-4.293a1 1 0 111.414 1.414L12 19.414z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArrowDown24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowDown)
export default IconArrowDown24
