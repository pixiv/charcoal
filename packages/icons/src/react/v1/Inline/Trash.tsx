import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTrash = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 10 12"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      d="M8 4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM7 1h1.5a1 1 0 1 1 0 2h-7a1 1 0 0 1 0-2H3V0h4z"
      fill="currentColor"
    />
  </svg>
)
export const IconTrashInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTrash)
export default IconTrashInline
