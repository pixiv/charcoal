import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBody = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12 2.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6m-8.9 8.3a.9.9 0 0 1 .9-.9h16a.9.9 0 0 1 0 1.8h-4.7v5.5l2.494 4.677a.9.9 0 1 1-1.588.846L13.74 17.8h-3.48l-2.466 4.623a.9.9 0 1 1-1.588-.847L8.7 16.9v-5.5H4a.9.9 0 0 1-.9-.9"
      fill="currentColor"
    />
  </svg>
)
export const IconBodySolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBody)
export default IconBodySolid
