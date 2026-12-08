import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPullUp = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M23.414 17.586a2 2 0 11-2.828 2.828L16 15.828l-4.586 4.586a2 2 0 01-2.828-2.828L16 10.172l7.414 7.414z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPullUp32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPullUp)
export default IconPullUp32
