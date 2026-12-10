import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFunnel = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M5.75 3c-2.481 0-3.694 3.025-1.9 4.738l5.323 5.086a.25.25 0 0 1 .077.18v6.378a1.75 1.75 0 0 0 2.533 1.565l1.447-.723a2.75 2.75 0 0 0 1.52-2.46v-4.76a.25.25 0 0 1 .077-.18l5.323-5.086C21.944 6.025 20.731 3 18.25 3z"
      fill="currentColor"
    />
  </svg>
)
export const IconFunnelSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFunnel)
export default IconFunnelSolid
