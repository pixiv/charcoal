import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgIdea = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="m16 16.93-.001 1.57a2 2 0 0 1-2.001 2h-.06a2 2 0 0 1-3.875 0h-.06a2 2 0 0 1-2-2L8 16.93a8 8 0 1 1 7.998 0M12 3.905a6.095 6.095 0 1 0 0 12.19 6.095 6.095 0 0 0 0-12.19M15 13a1 1 0 1 1-2 0 1 1 0 1 0-2 0 1 1 0 1 1-2 0 3 3 0 1 1 6 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconIdea24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgIdea)
export default IconIdea24
