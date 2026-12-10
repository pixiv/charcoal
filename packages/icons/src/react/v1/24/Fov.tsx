import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFov = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11 3a1 1 0 00-1.79-.614l-7 9a1 1 0 000 1.228l7 9A1 1 0 0011 21v-4.932l7.649 2.868A1 1 0 0020 18V6a1 1 0 00-1.351-.936L11 7.932V3zm7 13.557L5.848 12 18 7.443v9.114z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFov24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFov)
export default IconFov24
