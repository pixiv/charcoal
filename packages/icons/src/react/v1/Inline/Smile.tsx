import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSmile = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4m8 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4m-.11 2.89a5.5 5.5 0 0 1-7.78 0 1 1 0 0 1 1.415-1.415 3.5 3.5 0 0 0 4.95 0 1 1 0 0 1 1.414 1.414"
      fill="currentColor"
    />
  </svg>
)
export const IconSmileInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSmile)
export default IconSmileInline
