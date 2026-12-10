import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArchive = (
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
      d="M3.25 4.75a1.5 1.5 0 0 1 1.5-1.5h14.5a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5H4.75a1.5 1.5 0 0 1-1.5-1.5z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M4.75 10q-.389 0-.751-.087v8.333a2.75 2.75 0 0 0 2.75 2.75H17.25a2.75 2.75 0 0 0 2.75-2.75V9.913a3.3 3.3 0 0 1-.751.087zm4.75 2.25a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArchiveSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArchive)
export default IconArchiveSolid
