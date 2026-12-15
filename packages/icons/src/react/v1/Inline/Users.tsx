import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUsers = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 8 12"
    width={8}
    ref={ref}
    {...props}
  >
    <path
      d="M4 6A2.75 2.75 0 1 0 4 .5 2.75 2.75 0 0 0 4 6m0 0a4 4 0 0 1 4 4 1 1 0 0 1-1 1H1a1 1 0 0 1-1-1 4 4 0 0 1 4-4"
      fill="currentColor"
    />
  </svg>
)
export const IconUsersInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUsers)
export default IconUsersInline
