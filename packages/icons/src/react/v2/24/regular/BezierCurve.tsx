import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBezierCurve = (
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
      d="M9.832 8.245a7.35 7.35 0 0 0-5.17 6.594 2.501 2.501 0 1 1-1.504.056A8.85 8.85 0 0 1 7.33 7.75H4.347a1.5 1.5 0 1 1-.102-1.5h5.37a2.501 2.501 0 0 1 4.77 0h5.368a1.5 1.5 0 1 1-.102 1.5h-2.98a8.85 8.85 0 0 1 4.174 7.146 2.501 2.501 0 1 1-1.505-.058 7.35 7.35 0 0 0-5.171-6.593 2.5 2.5 0 0 1-4.337 0M11 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0m-7 9.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2m16 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBezierCurve: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBezierCurve)
export default IconBezierCurve
