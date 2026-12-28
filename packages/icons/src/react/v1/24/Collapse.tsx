import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCollapse = (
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
      d="m16.879 5-2.44 2.44-1.585-1.586a.5.5 0 0 0-.854.353V12H6.207a.5.5 0 0 0-.353.854l1.585 1.585L5 16.88 7.121 19l2.44-2.44 1.585 1.586a.5.5 0 0 0 .854-.353V12h5.793a.5.5 0 0 0 .353-.854l-1.585-1.585L19 7.12z"
      fill="currentColor"
    />
  </svg>
)
export const IconCollapse24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCollapse)
export default IconCollapse24
