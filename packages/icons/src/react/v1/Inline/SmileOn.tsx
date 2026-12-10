import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSmileOn = (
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
      d="m5 7.086 4.293-4.293a1 1 0 0 1 1.414 1.414L5 9.914 2.293 7.207a1 1 0 0 1 1.414-1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconSmileOnInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSmileOn)
export default IconSmileOnInline
