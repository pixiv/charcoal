import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLinenodes = (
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
      d="M16.502 5.002a2.5 2.5 0 1 1 1.34 2.215L7.219 17.843a2.5 2.5 0 1 1-1.062-1.06L16.784 6.155a2.5 2.5 0 0 1-.282-1.153"
      fill="currentColor"
    />
  </svg>
)
export const IconLineNodesSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLinenodes)
export default IconLineNodesSolid
