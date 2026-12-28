import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCopy = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.25 3a.75.75 0 0 0 0 1.5h1.5c.69 0 1.25.56 1.25 1.25v1.5h1.5v-1.5A2.75 2.75 0 0 0 15.75 3zm-8.5 14h1.5v1.5h-1.5A2.75 2.75 0 0 1 3 15.75v-1.5a.75.75 0 0 1 1.5 0v1.5c0 .69.56 1.25 1.25 1.25M4.5 10A.75.75 0 0 0 3 10v1.5a.75.75 0 0 0 1.5 0zm4.75-6.25A.75.75 0 0 1 10 3h1.5a.75.75 0 0 1 0 1.5H10a.75.75 0 0 1-.75-.75M5.75 3A2.75 2.75 0 0 0 3 5.75v1.5a.75.75 0 0 0 1.5 0v-1.5c0-.69.56-1.25 1.25-1.25h1.5a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M11.5 8.75a2.75 2.75 0 0 0-2.75 2.75v7a2.75 2.75 0 0 0 2.75 2.75h7a2.75 2.75 0 0 0 2.75-2.75v-7a2.75 2.75 0 0 0-2.75-2.75zm-1.25 2.75c0-.69.56-1.25 1.25-1.25h7c.69 0 1.25.56 1.25 1.25v7c0 .69-.56 1.25-1.25 1.25h-7c-.69 0-1.25-.56-1.25-1.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCopy: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCopy)
export default IconCopy
