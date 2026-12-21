import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgOutline = (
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
      d="M9.196 3.881a3.03 3.03 0 0 1 5.607 0l5.71 13.94a3.03 3.03 0 0 1-5.608 2.297l-.306-.748H9.4l-.307.748a3.03 3.03 0 0 1-5.607-2.296zM12 9.25a.25.25 0 0 1 .232.157l2 5a.25.25 0 0 1-.232.343h-4a.25.25 0 0 1-.232-.343l2-5A.25.25 0 0 1 12 9.25"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconOutlineSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOutline)
export default IconOutlineSolid
