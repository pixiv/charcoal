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
      clipRule="evenodd"
      d="M16.502 5.002a2.5 2.5 0 111.34 2.215L7.219 17.843a2.5 2.5 0 11-1.062-1.06L16.784 6.155a2.49 2.49 0 01-.282-1.153zm2.5-1a1 1 0 100 2 1 1 0 000-2zm-14 14a1 1 0 100 2 1 1 0 000-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLineNodes: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLinenodes)
export default IconLineNodes
