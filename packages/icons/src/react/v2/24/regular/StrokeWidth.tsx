import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgStrokeWidth = (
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
      d="M5.75 4.75A.75.75 0 0 1 6.5 4h11a.75.75 0 0 1 0 1.5h-11a.75.75 0 0 1-.75-.75m-2 5.75c0-.69.56-1.25 1.25-1.25h14a1.25 1.25 0 1 1 0 2.5H5c-.69 0-1.25-.56-1.25-1.25m.75 5a2.25 2.25 0 0 0 0 4.5h15a2.25 2.25 0 0 0 0-4.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconStrokeWidth: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgStrokeWidth)
export default IconStrokeWidth
