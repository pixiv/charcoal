import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFilter = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 10 12"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      d="M.099 1.567A1 1 0 0 1 1 1h8a1 1 0 0 1 .78 1.625L6 7.35V10a2 2 0 0 1-2 2V7.35L.22 2.626a1 1 0 0 1-.121-1.058"
      fill="currentColor"
    />
  </svg>
)
export const IconFilterInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFilter)
export default IconFilterInline
