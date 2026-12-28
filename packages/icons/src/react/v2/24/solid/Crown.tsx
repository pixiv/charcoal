import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCrown = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9.5 5.75a2.5 2.5 0 1 1 3.563 2.263q.15.129.269.3l1.965 2.81a1.75 1.75 0 0 0 2.216.561l1.258-.628a2.5 2.5 0 1 1 1.592.69l-1.15 5.845a3.875 3.875 0 0 1-3.802 3.128H8.59a3.875 3.875 0 0 1-3.803-3.128l-1.149-5.845-.137.004a2.5 2.5 0 1 1 1.73-.694l1.257.628a1.75 1.75 0 0 0 2.216-.562l1.965-2.81q.12-.17.27-.299A2.5 2.5 0 0 1 9.5 5.75"
      fill="currentColor"
    />
  </svg>
)
export const IconCrownSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCrown)
export default IconCrownSolid
