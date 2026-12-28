import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLock = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={24}
    viewBox="0 0 24 24"
    width={24}
    ref={ref}
    {...props}
  >
    <path d="M13 15a1 1 0 1 1-2 0 1 1 0 0 1 2 0" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M7.75 8.25v-2a4.25 4.25 0 0 1 8.5 0v2A3.75 3.75 0 0 1 20 12v6.25A3.75 3.75 0 0 1 16.25 22h-8.5A3.75 3.75 0 0 1 4 18.25V12a3.75 3.75 0 0 1 3.75-3.75m1.5-2a2.75 2.75 0 1 1 5.5 0v2h-5.5zm-1.5 3.5A2.25 2.25 0 0 0 5.5 12v6.25a2.25 2.25 0 0 0 2.25 2.25h8.5a2.25 2.25 0 0 0 2.25-2.25V12a2.25 2.25 0 0 0-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLock: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLock)
export default IconLock
