import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgResolution = (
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
      d="M3 6.75A3.75 3.75 0 0 1 6.75 3h10.5A3.75 3.75 0 0 1 21 6.75v10.5A3.75 3.75 0 0 1 17.25 21H6.75A3.75 3.75 0 0 1 3 17.25zM6.75 4.5A2.25 2.25 0 0 0 4.5 6.75v.5H14A2.75 2.75 0 0 1 16.75 10v9.5h.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25zm8.5 15V10c0-.69-.56-1.25-1.25-1.25H4.5v2.75h6.25c.966 0 1.75.784 1.75 1.75v6.25zM4.5 17.25V13h6.25a.25.25 0 0 1 .25.25v6.25H6.75a2.25 2.25 0 0 1-2.25-2.25"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconResolution: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgResolution)
export default IconResolution
