import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRotate90DegreesCc = (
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
      d="m2.28 11.49 3.65-3.66c.78-.79 2.04-.79 2.83-.01l3.67 3.68c.78.78.78 2.05 0 2.83l-3.66 3.65c-.78.78-2.05.78-2.83 0l-3.66-3.66c-.78-.78-.78-2.05 0-2.83m4.37-1.55L4.4 12.19c-.39.39-.39 1.03 0 1.42l2.24 2.23c.4.39 1.03.39 1.42 0l2.25-2.25a.996.996 0 0 0 0-1.41L8.07 9.94c-.4-.39-1.03-.39-1.42 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M19.36 6.64A8.95 8.95 0 0 0 13 4v-.83c0-.89-1.08-1.34-1.71-.71L9.47 4.29a.996.996 0 0 0 0 1.41l1.83 1.83c.62.63 1.7.19 1.7-.7V6c2.02 0 4.03.86 5.45 2.61 2.05 2.52 2.05 6.27 0 8.79a6.985 6.985 0 0 1-7.74 2.21 1 1 0 0 0-1.02.26c-.5.5-.34 1.39.34 1.62a8.95 8.95 0 0 0 9.33-2.13 8.98 8.98 0 0 0 0-12.72"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconRotate90DegreesCc24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRotate90DegreesCc)
export default IconRotate90DegreesCc24
