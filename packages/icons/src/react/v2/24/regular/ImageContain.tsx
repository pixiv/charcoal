import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImagecontain = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={24}
    viewBox="0 0 24 24"
    width={24}
    ref={ref}
    {...props}
  >
    <path d="M15 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M8 6.25A1.75 1.75 0 0 0 6.25 8v8c0 .966.784 1.75 1.75 1.75h8A1.75 1.75 0 0 0 17.75 16V8A1.75 1.75 0 0 0 16 6.25zM7.75 8A.25.25 0 0 1 8 7.75h8a.25.25 0 0 1 .25.25v8a.25.25 0 0 1-.057.16l-4.459-4.088a2.49 2.49 0 0 0-3.442.075l-.542.542zm0 6.81V16c0 .138.112.25.25.25h6.072l-3.351-3.072a.99.99 0 0 0-1.368.03z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M7.75 2A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h8.5A3.75 3.75 0 0 0 20 18.25V5.75A3.75 3.75 0 0 0 16.25 2zM5.5 5.75A2.25 2.25 0 0 1 7.75 3.5h8.5a2.25 2.25 0 0 1 2.25 2.25v12.5a2.25 2.25 0 0 1-2.25 2.25h-8.5a2.25 2.25 0 0 1-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageContain: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImagecontain)
export default IconImageContain
