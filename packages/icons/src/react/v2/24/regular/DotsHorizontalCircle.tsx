import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDotshorizontalcircle = (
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
      d="M12 13a1 1 0 100-2 1 1 0 000 2zM9 12a1 1 0 11-2 0 1 1 0 012 0zM16 13a1 1 0 100-2 1 1 0 000 2z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM3.5 12a8.5 8.5 0 1117 0 8.5 8.5 0 01-17 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconDotsHorizontalCircle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDotshorizontalcircle)
export default IconDotsHorizontalCircle
