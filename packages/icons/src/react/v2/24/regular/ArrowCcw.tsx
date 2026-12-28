import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowccw = (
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
      d="M12.458 4.5c-2.072 0-3.947.84-5.305 2.199-.722.722-1.544 1.673-2.193 2.454l-.129.156h3.286a.75.75 0 1 1 0 1.5H3.264a.75.75 0 0 1-.75-.75V5.206a.75.75 0 0 1 1.5 0v2.74C4.638 7.203 5.4 6.33 6.092 5.638A9 9 0 1 1 12.458 21a9.004 9.004 0 0 1-8.648-6.5.75.75 0 1 1 1.44-.416A7.5 7.5 0 1 0 12.458 4.5"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowCcw: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowccw)
export default IconArrowCcw
