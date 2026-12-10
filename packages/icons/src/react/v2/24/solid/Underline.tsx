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
      d="M8.25 3.75a1.25 1.25 0 1 0-2.5 0v7.75a6.25 6.25 0 1 0 12.5 0V3.75a1.25 1.25 0 0 0-2.5 0v7.75a3.75 3.75 0 0 1-7.5 0zM3.754 21.5h16.492a1.25 1.25 0 0 0 0-2.5H3.754a1.25 1.25 0 1 0 0 2.5"
      fill="currentColor"
    />
  </svg>
)
export const IconUnderlineSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUnderline)
export default IconUnderlineSolid
