import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAirbrush = (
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
      d="M3.5 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0m1 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-4 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m1 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-2-6a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2m1 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3-3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m6.25-6.5A1.75 1.75 0 0 0 12 7.25v3c0 .966.784 1.75 1.75 1.75h3a1.75 1.75 0 0 0 1.75-1.75v-3a1.75 1.75 0 0 0-1.75-1.75zM9.5 17.25a3.75 3.75 0 0 1 3.75-3.75h4A3.75 3.75 0 0 1 21 17.25v3A1.75 1.75 0 0 1 19.25 22h-8a1.75 1.75 0 0 1-1.75-1.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconAirbrushSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAirbrush)
export default IconAirbrushSolid
