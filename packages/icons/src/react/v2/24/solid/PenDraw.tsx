import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPendraw = (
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
      d="M15.655 3.415a3.25 3.25 0 1 1 4.596 4.596L8.011 20.25h12.817a.75.75 0 0 1 0 1.5H3.779a.75.75 0 0 1-.342-.083 1.75 1.75 0 0 1-1.425-2l.303-1.902a3.75 3.75 0 0 1 1.052-2.063z"
      fill="currentColor"
    />
  </svg>
)
export const IconPenDrawSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPendraw)
export default IconPenDrawSolid
