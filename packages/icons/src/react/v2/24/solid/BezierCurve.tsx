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
      d="M12 4.5c-1.12 0-2.067.736-2.386 1.75h-5.37a1.498 1.498 0 0 0-2.744.838 1.5 1.5 0 0 0 2.847.662H7.33a8.85 8.85 0 0 0-4.173 7.145 2.501 2.501 0 1 0 1.504-.056 7.35 7.35 0 0 1 5.17-6.594 2.499 2.499 0 0 0 4.337 0 7.35 7.35 0 0 1 5.17 6.593 2.501 2.501 0 1 0 1.506.058A8.85 8.85 0 0 0 16.67 7.75h2.98a1.5 1.5 0 1 0 .102-1.5h-5.367A2.5 2.5 0 0 0 12 4.5"
      fill="currentColor"
    />
  </svg>
)
export const IconBezierCurveSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBezierCurve)
export default IconBezierCurveSolid
