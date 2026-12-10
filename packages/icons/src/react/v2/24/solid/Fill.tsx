import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFill = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M10.134 1.866a1.25 1.25 0 1 0-1.768 1.768l.616.616-5.995 5.995a4.25 4.25 0 0 0 0 6.01l3.758 3.758a4.25 4.25 0 0 0 6.01 0l6.172-6.172a2.25 2.25 0 0 0 0-3.182zm.616 4.152-5.995 5.995A1.75 1.75 0 0 0 4.411 14h10.821l1.75-1.75z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M19.25 21.25a2 2 0 0 0 2-2c0-1.105-2-3.75-2-3.75s-2 2.645-2 3.75a2 2 0 0 0 2 2"
      fill="currentColor"
    />
  </svg>
)
export const IconFillSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFill)
export default IconFillSolid
