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
      d="M4.5 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m1 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0m2 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-2-6a1 1 0 1 0 0-2 1 1 0 0 0 0 2m1 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2m5-5a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 7.25c0-.966.784-1.75 1.75-1.75h3c.966 0 1.75.784 1.75 1.75v3A1.75 1.75 0 0 1 16.75 12h-3A1.75 1.75 0 0 1 12 10.25zM13.75 7a.25.25 0 0 0-.25.25v3c0 .138.112.25.25.25h3a.25.25 0 0 0 .25-.25v-3a.25.25 0 0 0-.25-.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M13.25 15A2.25 2.25 0 0 0 11 17.25v4a.75.75 0 0 1-1.5 0v-4a3.75 3.75 0 0 1 3.75-3.75h4A3.75 3.75 0 0 1 21 17.25v4a.75.75 0 0 1-1.5 0v-4A2.25 2.25 0 0 0 17.25 15z"
      fill="currentColor"
    />
  </svg>
)
export const IconAirbrush: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAirbrush)
export default IconAirbrush
