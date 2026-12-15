import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShareIos = (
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
      d="M17 18.004V9.918l3.293 3.293a1 1 0 0 0 1.414-1.414L16 6.09l-5.707 5.707a1 1 0 1 0 1.414 1.414L15 9.918v8.086a1 1 0 1 0 2 0"
      fill="currentColor"
    />
    <path
      d="M25 24v-7h-2v7a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1v-7H7v7a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3"
      fill="currentColor"
    />
  </svg>
)
export const IconShareIos32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShareIos)
export default IconShareIos32
