import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFolder = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 12 12"
    width={12}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M0 2a2 2 0 0 1 2-2h2.342a2 2 0 0 1 1.506.683L6.125 1H10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm1 2V3h10v1z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFolderInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFolder)
export default IconFolderInline
