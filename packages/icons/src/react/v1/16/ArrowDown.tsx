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
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      d="m9 9.586 2.293-2.293a1 1 0 1 1 1.414 1.414L8 13.414 3.293 8.707a1 1 0 0 1 1.414-1.414L7 9.586V3.5a1 1 0 0 1 2 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowDown16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowDown)
export default IconArrowDown16
