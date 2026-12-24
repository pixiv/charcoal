import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFlipvertical = (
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
      d="M21 12.75a.75.75 0 0 0 0-1.5H3a.75.75 0 0 0 0 1.5z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M16.287 3c1.627 0 2.374 2.025 1.136 3.081l-4.05 3.456a1.75 1.75 0 0 1-2.222.04L6.787 6.123C5.487 5.092 6.215 3 7.874 3zm.163 1.94a.25.25 0 0 0-.163-.44H7.874a.25.25 0 0 0-.156.446l4.364 3.456a.25.25 0 0 0 .317-.006zM16.287 21c1.627 0 2.374-2.025 1.136-3.081l-4.05-3.456a1.75 1.75 0 0 0-2.222-.04l-4.364 3.455C5.487 18.908 6.215 21 7.874 21zm.163-1.94a.25.25 0 0 1-.163.44H7.874a.25.25 0 0 1-.156-.446l4.364-3.456a.25.25 0 0 1 .317.006z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFlipVertical: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFlipvertical)
export default IconFlipVertical
