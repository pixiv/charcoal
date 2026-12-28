import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAdd = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9 9h3a1 1 0 1 0 0-2H9V4a1 1 0 0 0-2 0v3H4a1 1 0 0 0 0 2h3v3a1 1 0 1 0 2 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconAdd16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAdd)
export default IconAdd16
