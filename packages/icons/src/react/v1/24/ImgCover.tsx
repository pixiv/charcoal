import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImgCover = (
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
      d="M5 5.5a.5.5 0 0 1 .5-.5H15v7.327a.5.5 0 0 0-.26.17l-2.602 3.261-1.745-2.045a.5.5 0 0 0-.771.012L7.65 16.188a.5.5 0 0 0 .39.812H15v2H5.5a.5.5 0 0 1-.5-.5z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3zM4 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M19 5h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2z"
      fill="currentColor"
      opacity={0.32}
    />
  </svg>
)
export const IconImgCover24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImgCover)
export default IconImgCover24
