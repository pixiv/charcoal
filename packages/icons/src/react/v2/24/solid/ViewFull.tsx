import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgViewfull = (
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
      d="M5.766 2.5a3.25 3.25 0 0 0-3.25 3.25v2.64a1.25 1.25 0 0 0 2.5 0V5.75a.75.75 0 0 1 .75-.75h2.12a1.25 1.25 0 1 0 0-2.5zm10.36 0a1.25 1.25 0 1 0 0 2.5h2.12a.75.75 0 0 1 .75.75v2.64a1.25 1.25 0 0 0 2.5 0V5.75a3.25 3.25 0 0 0-3.25-3.25zM5.016 15.607a1.25 1.25 0 1 0-2.5 0v2.64a3.25 3.25 0 0 0 3.25 3.25h2.12a1.25 1.25 0 1 0 0-2.5h-2.12a.75.75 0 0 1-.75-.75zm16.48 0a1.25 1.25 0 1 0-2.5 0v2.64a.75.75 0 0 1-.75.75h-2.12a1.25 1.25 0 1 0 0 2.5h2.12a3.25 3.25 0 0 0 3.25-3.25z"
      fill="currentColor"
    />
    <path
      d="M11.01 8.381a1.25 1.25 0 0 0 .022-2.5l-3.925-.035a1.25 1.25 0 0 0-1.26 1.261l.034 3.925a1.25 1.25 0 1 0 2.5-.023l-.007-.868 5.548 5.549-.868-.008a1.25 1.25 0 0 0-.022 2.5l3.924.035a1.25 1.25 0 0 0 1.262-1.261l-.036-3.924a1.25 1.25 0 0 0-2.5.022l.008.868-5.549-5.548z"
      fill="currentColor"
    />
  </svg>
)
export const IconViewFullSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgViewfull)
export default IconViewFullSolid
