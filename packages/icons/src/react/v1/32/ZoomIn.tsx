import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgZoomIn = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      d="M15 11a1 1 0 1 0-2 0v2.006h-2.006a1 1 0 0 0 0 2H13v2.006a1 1 0 1 0 2 0v-2.006h2.006a1 1 0 0 0 0-2H15z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M20.892 18.064a8 8 0 1 0-2.828 2.828l3.584 3.585a2 2 0 1 0 2.829-2.829zM14 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconZoomIn32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgZoomIn)
export default IconZoomIn32
