import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRedo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.772 5.592a1.19 1.19 0 0 1 1.684-1.684l4 4a1.19 1.19 0 0 1 0 1.684l-4 4a1.19 1.19 0 1 1-1.684-1.684L16.68 10H9.364a4 4 0 0 0 0 8h4a1.25 1.25 0 0 1 0 2.5h-4a6.5 6.5 0 1 1 0-13h7.316z"
      fill="currentColor"
    />
  </svg>
)
export const IconRedoSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRedo)
export default IconRedoSolid
