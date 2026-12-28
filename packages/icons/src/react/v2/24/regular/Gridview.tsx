import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgGridview = (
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
      d="M7.749 3.75a.75.75 0 1 0-1.5 0v2.498H3.751a.75.75 0 0 0 0 1.5H6.25v3.5H3.751a.75.75 0 0 0 0 1.5H6.25v3.5H3.751a.75.75 0 0 0 0 1.5H6.25v2.498a.75.75 0 1 0 1.5 0v-2.498h3.5v2.498a.75.75 0 1 0 1.5 0v-2.498h3.5v2.498a.75.75 0 1 0 1.5 0v-2.498h2.498a.75.75 0 1 0 0-1.5H17.75v-3.5h2.498a.75.75 0 1 0 0-1.5H17.75v-3.5h2.498a.75.75 0 0 0 0-1.5H17.75V3.75a.75.75 0 0 0-1.5 0v2.498h-3.5V3.75a.75.75 0 0 0-1.5 0v2.498h-3.5zm8.5 12.498v-3.5h-3.5v3.5zm-5 0v-3.5h-3.5v3.5zm5-8.5v3.5h-3.5v-3.5zm-5 3.5v-3.5h-3.5v3.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconGridview: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGridview)
export default IconGridview
