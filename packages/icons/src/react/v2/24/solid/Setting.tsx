import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSetting = (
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
      d="M8.476 4.378a2.376 2.376 0 0 1 2.376-2.376h2.296a2.376 2.376 0 0 1 2.376 2.376.876.876 0 0 0 1.314.758 2.377 2.377 0 0 1 3.247.87l1.147 1.987a2.376 2.376 0 0 1-.87 3.246.876.876 0 0 0 0 1.519 2.377 2.377 0 0 1 .87 3.246l-1.147 1.987a2.377 2.377 0 0 1-3.246.87.877.877 0 0 0-1.315.76 2.377 2.377 0 0 1-2.377 2.377h-2.294a2.377 2.377 0 0 1-2.377-2.377.877.877 0 0 0-1.315-.76 2.376 2.376 0 0 1-3.246-.87l-1.147-1.987a2.376 2.376 0 0 1 .87-3.247.876.876 0 0 0 0-1.517 2.376 2.376 0 0 1-.87-3.246l1.147-1.988a2.376 2.376 0 0 1 3.247-.87.876.876 0 0 0 1.314-.758M8.75 12a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSettingSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSetting)
export default IconSettingSolid
