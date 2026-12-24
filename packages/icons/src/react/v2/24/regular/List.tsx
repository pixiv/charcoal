import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgList = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3.15 6.043a1 1 0 1 0 0-2 1 1 0 0 0 0 2m4.1-1.75a.75.75 0 1 0 0 1.5h14a.75.75 0 1 0 0-1.5zm0 6.957a.75.75 0 1 0 0 1.5h14a.75.75 0 1 0 0-1.5zm-.75 7.707a.75.75 0 0 1 .75-.75h14a.75.75 0 1 1 0 1.5h-14a.75.75 0 0 1-.75-.75M4.15 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1 7.957a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
      fill="currentColor"
    />
  </svg>
)
export const IconList: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgList)
export default IconList
