import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSelectimage = (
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
      d="M3.751 7.501a.75.75 0 0 1-.75-.75 3.75 3.75 0 0 1 3.75-3.75.75.75 0 1 1 0 1.5 2.25 2.25 0 0 0-2.25 2.25.75.75 0 0 1-.75.75m0 9.003a.75.75 0 0 0-.75.75 3.75 3.75 0 0 0 3.75 3.75.75.75 0 0 0 0-1.5 2.25 2.25 0 0 1-2.25-2.25.75.75 0 0 0-.75-.75m17.206.75a.75.75 0 0 0-1.5 0 2.25 2.25 0 0 1-2.25 2.25.75.75 0 1 0 0 1.5 3.75 3.75 0 0 0 3.75-3.75m-.707-9.753a.75.75 0 0 0 .75-.75 3.75 3.75 0 0 0-3.75-3.75.75.75 0 0 0 0 1.5 2.25 2.25 0 0 1 2.25 2.25c0 .415.336.75.75.75M4.501 9.49a.75.75 0 1 0-1.5 0v1a.75.75 0 0 0 1.5 0zm15.749-.75a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75m-5.765-4.239a.75.75 0 0 0 0-1.5h-1a.75.75 0 1 0 0 1.5zm.75 15.753a.75.75 0 0 1-.75.75h-1a.75.75 0 1 1 0-1.5h1a.75.75 0 0 1 .75.75M4.501 13.487a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0zm15.706-.75a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75m-9.693-8.236a.75.75 0 0 0 0-1.5h-1a.75.75 0 0 0 0 1.5zm.75 15.753a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M7.75 6A1.75 1.75 0 0 0 6 7.75v7.323l2.184-2.184a2.75 2.75 0 0 1 3.889 0l4.937 4.938A1.75 1.75 0 0 0 18 16.25v-8.5A1.75 1.75 0 0 0 16.25 6zm8 4.002a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m15.063 18-4.05-4.05a1.25 1.25 0 0 0-1.768 0l-3.068 3.068A1.75 1.75 0 0 0 7.75 18z"
      fill="currentColor"
    />
  </svg>
)
export const IconSelectImageSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSelectimage)
export default IconSelectImageSolid
