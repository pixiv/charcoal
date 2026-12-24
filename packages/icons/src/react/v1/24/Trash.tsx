import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTrash = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9 4h6v1h2.5a1 1 0 1 1 0 2h-11a1 1 0 0 1 0-2H9zM7.01 8a1 1 0 0 0-1 1.01l.105 10a1 1 0 0 0 1 .99H17a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1z"
      fill="currentColor"
    />
  </svg>
)
export const IconTrash24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTrash)
export default IconTrash24
