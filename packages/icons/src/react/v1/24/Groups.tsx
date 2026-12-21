import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgGroups = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm5.5 6.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5M12 17a3.5 3.5 0 1 0-7 0 1 1 0 0 0 1 1h12a1 1 0 0 0 1-1 3.5 3.5 0 0 0-3.5-3.5 2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5A3.5 3.5 0 0 0 12 17"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconGroups24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGroups)
export default IconGroups24
