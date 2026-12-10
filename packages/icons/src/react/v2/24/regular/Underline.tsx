import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUnderline = (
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
      d="M7.75 3.75a.75.75 0 0 0-1.5 0v7.75a5.75 5.75 0 0 0 11.5 0V3.75a.75.75 0 0 0-1.5 0v7.75a4.25 4.25 0 0 1-8.5 0zM3.754 21h16.492a.75.75 0 1 0 0-1.5H3.754a.75.75 0 1 0 0 1.5"
      fill="currentColor"
    />
  </svg>
)
export const IconUnderline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUnderline)
export default IconUnderline
