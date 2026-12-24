import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSearch = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      clipRule="evenodd"
      d="M10.757 12.172a5 5 0 1 1 1.414-1.414l2.036 2.035a1 1 0 0 1-1.414 1.414zM11 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSearch16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSearch)
export default IconSearch16
