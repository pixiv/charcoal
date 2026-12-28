import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDuplicate = (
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
      d="M10.5 7a.75.75 0 0 1 .75.75v2h2a.75.75 0 0 1 0 1.5h-2v2a.75.75 0 0 1-1.5 0v-2h-2a.75.75 0 0 1 0-1.5h2v-2A.75.75 0 0 1 10.5 7"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M3 6.75A3.75 3.75 0 0 1 6.75 3h7.5A3.75 3.75 0 0 1 18 6.75v7.5A3.75 3.75 0 0 1 14.25 18h-7.5A3.75 3.75 0 0 1 3 14.25zM6.75 4.5A2.25 2.25 0 0 0 4.5 6.75v7.5a2.25 2.25 0 0 0 2.25 2.25h7.5a2.25 2.25 0 0 0 2.25-2.25v-7.5a2.25 2.25 0 0 0-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M6.749 19.5a3.74 3.74 0 0 0 3 1.5h7.5a3.75 3.75 0 0 0 3.75-3.75v-7.5a3.74 3.74 0 0 0-1.499-3v7.5l-.001.102v2.898a2.25 2.25 0 0 1-2.25 2.25z"
      fill="currentColor"
    />
  </svg>
)
export const IconDuplicate: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDuplicate)
export default IconDuplicate
