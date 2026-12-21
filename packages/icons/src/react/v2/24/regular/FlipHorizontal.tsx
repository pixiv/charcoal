import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFliphorizontal = (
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
      d="M12.75 3a.75.75 0 0 0-1.5 0v18a.75.75 0 0 0 1.5 0z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M3 7.713c0-1.627 2.025-2.374 3.081-1.136l3.456 4.05a1.75 1.75 0 0 1 .04 2.222l-3.455 4.364C5.092 18.513 3 17.785 3 16.126zm1.94-.163a.25.25 0 0 0-.44.163v8.414c0 .236.299.34.446.155l3.456-4.364a.25.25 0 0 0-.006-.317zM21 7.713c0-1.627-2.025-2.374-3.081-1.136l-3.456 4.05a1.75 1.75 0 0 0-.04 2.222l3.455 4.364c1.03 1.3 3.122.572 3.122-1.087zm-1.94-.163a.25.25 0 0 1 .44.163v8.414a.25.25 0 0 1-.446.155l-3.456-4.364a.25.25 0 0 1 .006-.317z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFlipHorizontal: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFliphorizontal)
export default IconFlipHorizontal
