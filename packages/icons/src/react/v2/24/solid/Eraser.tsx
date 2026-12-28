import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgEraser = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11.34 3.907a3.95 3.95 0 0 1 5.584 0l2.92 2.919a3.95 3.95 0 0 1 0 5.584L13.9 18.352 5.398 9.848z"
      fill="currentColor"
    />
    <path
      d="m4.305 10.941 8.504 8.504-.305.305H20.5a.75.75 0 1 1 0 1.5h-11l-.04-.001a3.94 3.94 0 0 1-2.884-1.156l-2.92-2.919a3.95 3.95 0 0 1 0-5.584z"
      fill="currentColor"
    />
  </svg>
)
export const IconEraserSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEraser)
export default IconEraserSolid
