import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLogout = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.75 3A3.75 3.75 0 0 0 3 6.75v10.5A3.75 3.75 0 0 0 6.75 21h5.5A3.75 3.75 0 0 0 16 17.25V15.5a.75.75 0 0 0-1.5 0v1.75a2.25 2.25 0 0 1-2.25 2.25h-5.5a2.25 2.25 0 0 1-2.25-2.25V6.75A2.25 2.25 0 0 1 6.75 4.5h5.5a2.25 2.25 0 0 1 2.25 2.25V8.5a.75.75 0 0 0 1.5 0V6.75A3.75 3.75 0 0 0 12.25 3z"
      fill="currentColor"
    />
    <path
      d="M18.28 7.97a.75.75 0 1 0-1.06 1.06l2.22 2.22H11.5a.75.75 0 0 0 0 1.5h7.94l-2.22 2.22a.75.75 0 1 0 1.06 1.06l3.5-3.5a.75.75 0 0 0 0-1.06z"
      fill="currentColor"
    />
  </svg>
)
export const IconLogout: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLogout)
export default IconLogout
