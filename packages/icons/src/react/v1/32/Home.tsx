import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHome = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      d="M19 19.5a3 3 0 1 0-6 0V25a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9.586a1 1 0 0 1 .293-.707l9.994-9.994a1 1 0 0 1 1.414 0L26.713 14.9a1 1 0 0 1 .287.701V25a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1z"
      fill="currentColor"
    />
  </svg>
)
export const IconHome32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHome)
export default IconHome32
