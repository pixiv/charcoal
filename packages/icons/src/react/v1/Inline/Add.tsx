import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAdd = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={10}
    viewBox="0 0 10 10"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      d="M6 6h3a1 1 0 1 0 0-2H6V1a1 1 0 0 0-2 0v3H1a1 1 0 0 0 0 2h3v3a1 1 0 1 0 2 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconAddInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAdd)
export default IconAddInline
