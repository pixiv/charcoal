import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSet = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9.414 8H15a1 1 0 1 0 0-2H6v9.25a1 1 0 1 0 2 0V9.414l7.293 7.293a1 1 0 0 0 1.414-1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconSet24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSet)
export default IconSet24
