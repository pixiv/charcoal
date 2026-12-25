import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDelete = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M8.25 4.8v.45H3a.75.75 0 0 0 0 1.5h1.105l1.831 12.015a3.75 3.75 0 0 0 3.707 3.185h4.672a3.75 3.75 0 0 0 3.705-3.173L19.892 6.75H21a.75.75 0 0 0 0-1.5h-5.25V4.8A2.75 2.75 0 0 0 13 2.05h-2A2.75 2.75 0 0 0 8.25 4.8M11 3.55c-.69 0-1.25.56-1.25 1.25v.45h4.5V4.8c0-.69-.56-1.25-1.25-1.25zM10.75 11a.75.75 0 0 0-1.5 0v5a.75.75 0 0 0 1.5 0zm3.25-.75a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconDeleteSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDelete)
export default IconDeleteSolid
