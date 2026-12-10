import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSearch = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      clipRule="evenodd"
      d="M11 2.75a8.25 8.25 0 1 0 5.28 14.59l3.69 3.69a.75.75 0 1 0 1.06-1.06l-3.69-3.69A8.25 8.25 0 0 0 11 2.75M4.25 11a6.75 6.75 0 1 1 13.5 0 6.75 6.75 0 0 1-13.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSearch: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSearch)
export default IconSearch
