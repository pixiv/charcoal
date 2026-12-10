import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgClose = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="m18.828 16 4.586 4.586a2 2 0 1 1-2.828 2.828L16 18.828l-4.586 4.586a2 2 0 1 1-2.828-2.828L13.172 16l-4.586-4.586a2 2 0 1 1 2.828-2.828L16 13.172l4.586-4.586a2 2 0 1 1 2.828 2.828z"
      fill="currentColor"
    />
  </svg>
)
export const IconClose32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgClose)
export default IconClose32
