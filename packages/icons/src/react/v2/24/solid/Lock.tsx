import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLock = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M16.25 8.25A3.75 3.75 0 0 1 20 12v6.25A3.75 3.75 0 0 1 16.25 22h-8.5A3.75 3.75 0 0 1 4 18.25V12a3.75 3.75 0 0 1 3.75-3.75v-2a4.25 4.25 0 0 1 8.5 0zM12 3.5a2.75 2.75 0 0 0-2.75 2.75v2h5.5v-2A2.75 2.75 0 0 0 12 3.5M13 15a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLockSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLock)
export default IconLockSolid
