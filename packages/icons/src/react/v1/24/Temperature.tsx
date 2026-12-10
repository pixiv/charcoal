import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTemperature = (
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
      d="M15 15.354V5a3 3 0 1 0-6 0v10.354a4 4 0 1 0 6 0M12 4a1 1 0 0 0-1 1v7h2V5a1 1 0 0 0-1-1"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTemperature24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTemperature)
export default IconTemperature24
