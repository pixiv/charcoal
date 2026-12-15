import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgExpand = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="m14.121 12 2.44-2.44 1.585 1.586a.5.5 0 0 0 .854-.353V5h-5.793a.5.5 0 0 0-.353.854l1.585 1.585L12 9.88zm-4.242 0-2.44 2.44-1.585-1.586a.5.5 0 0 0-.854.353V19h5.793a.5.5 0 0 0 .353-.854l-1.585-1.585L12 14.12z"
      fill="currentColor"
    />
  </svg>
)
export const IconExpand24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgExpand)
export default IconExpand24
