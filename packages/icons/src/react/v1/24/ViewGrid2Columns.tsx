import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgViewGrid2Columns = (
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
      d="M6 5a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1h4.5a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zm7.5 0a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1H18a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zM5 13.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zm8.5-1a1 1 0 0 0-1 1V18a1 1 0 0 0 1 1H18a1 1 0 0 0 1-1v-4.5a1 1 0 0 0-1-1z"
      fill="currentColor"
    />
  </svg>
)
export const IconViewGrid2Columns24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgViewGrid2Columns)
export default IconViewGrid2Columns24
