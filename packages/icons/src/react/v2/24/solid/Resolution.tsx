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
      d="M3 6.75A3.75 3.75 0 0 1 6.75 3h10.5A3.75 3.75 0 0 1 21 6.75v10.5A3.75 3.75 0 0 1 17.25 21H17V9.75A2.75 2.75 0 0 0 14.25 7H3z"
      fill="currentColor"
    />
    <path
      d="M3 8.5v3.25h7.5c.966 0 1.75.784 1.75 1.75V21h3.25V9.75c0-.69-.56-1.25-1.25-1.25z"
      fill="currentColor"
    />
    <path
      d="M10.5 13.25a.25.25 0 0 1 .25.25V21h-4A3.75 3.75 0 0 1 3 17.25v-4z"
      fill="currentColor"
    />
  </svg>
)
export const IconResolutionSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgResolution)
export default IconResolutionSolid
