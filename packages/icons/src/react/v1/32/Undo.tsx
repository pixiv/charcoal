import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUndo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      clipRule="evenodd"
      d="M11.155 4.27a1 1 0 0 1 0 1.413L8.838 8H18a9 9 0 0 1 0 18h-4a1 1 0 1 1 0-2h4a7 7 0 1 0 0-14H8.86l2.295 2.295a1 1 0 0 1-1.415 1.414l-4.72-4.72 4.72-4.72a1 1 0 0 1 1.415 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconUndo32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUndo)
export default IconUndo32
