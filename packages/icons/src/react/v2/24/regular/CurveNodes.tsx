import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCurvenodes = (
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
      d="M5.006 17.118c.195-6.634 5.457-11.996 12.05-12.35a2.5 2.5 0 1 0 .15-1.508c-7.49.28-13.502 6.344-13.7 13.856a2.501 2.501 0 1 0 1.5.002M19.502 3.252a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-16.25 16.25a1 1 0 1 1 2 0 1 1 0 0 1-2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCurveNodes: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCurvenodes)
export default IconCurveNodes
