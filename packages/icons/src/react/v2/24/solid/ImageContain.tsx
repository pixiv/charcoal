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
    <path
      clipRule="evenodd"
      d="M7.25 8a.25.25 0 0 1 .25-.25h9a.25.25 0 0 1 .25.25v8a.25.25 0 0 1-.25.25h-.208l-4.558-4.178a2.49 2.49 0 0 0-3.442.075L7.25 13.19zm8.25 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M7.25 15.31V16c0 .138.112.25.25.25h6.572l-3.351-3.072a.99.99 0 0 0-1.368.03z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M7.75 2A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h8.5A3.75 3.75 0 0 0 20 18.25V5.75A3.75 3.75 0 0 0 16.25 2zM7.5 6.25A1.75 1.75 0 0 0 5.75 8v8c0 .966.784 1.75 1.75 1.75h9A1.75 1.75 0 0 0 18.25 16V8a1.75 1.75 0 0 0-1.75-1.75z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageContainSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImagecontain)
export default IconImageContainSolid
