import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgNavigator = (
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
      d="M6.25 6.5A1.75 1.75 0 0 0 4.5 8.25v4c0 .966.784 1.75 1.75 1.75h5A1.75 1.75 0 0 0 13 12.25v-4a1.75 1.75 0 0 0-1.75-1.75zM6 8.25A.25.25 0 0 1 6.25 8h5a.25.25 0 0 1 .25.25v4a.25.25 0 0 1-.25.25h-5a.25.25 0 0 1-.25-.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zM3.5 8.45A2.95 2.95 0 0 1 6.45 5.5h11.1a2.95 2.95 0 0 1 2.95 2.95v7.1a2.95 2.95 0 0 1-2.95 2.95H6.45a2.95 2.95 0 0 1-2.95-2.95z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconNavigator: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgNavigator)
export default IconNavigator
