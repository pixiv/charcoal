import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHome = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9 19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7.586a1 1 0 0 1 .293-.707l8-8a1 1 0 0 1 1.414 0l8 8a1 1 0 0 1 .293.707V19a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3.5a3 3 0 1 0-6 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconHome24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHome)
export default IconHome24
