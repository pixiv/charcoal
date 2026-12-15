import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTransform = (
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
      d="M17.1 3.8a2.501 2.501 0 1 1 3.15 3.086v10.229A2.501 2.501 0 1 1 17.1 20.2L6.893 18.743a1 1 0 0 1-.119-.027 2.5 2.5 0 1 1-3.025-3.758V9.042a2.5 2.5 0 1 1 3.025-3.758 1 1 0 0 1 .119-.026zm-11.85 11a2.5 2.5 0 0 1 2 2.478l9.884 1.412a2.5 2.5 0 0 1 1.616-1.576V6.887a2.5 2.5 0 0 1-1.616-1.576L7.25 6.722v.028a2.5 2.5 0 0 1-2 2.45z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTransformSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTransform)
export default IconTransformSolid
