import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRotatecw = (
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
      d="M11.943 1.161a.75.75 0 0 1 1.053.124l1.927 2.443a.75.75 0 0 1-.124 1.053l-2.442 1.927a.75.75 0 1 1-.93-1.177l1.018-.803-1.682-.45a5.25 5.25 0 0 0-6.43 3.712l-.858 3.204a.75.75 0 1 1-1.45-.388l.86-3.205A6.75 6.75 0 0 1 11.15 2.83l1.46.39-.793-1.004a.75.75 0 0 1 .125-1.054m-3.387 9.542a3.75 3.75 0 0 1 4.593-2.652l5.795 1.553a3.75 3.75 0 0 1 2.652 4.593l-1.553 5.795a3.75 3.75 0 0 1-4.593 2.652l-5.795-1.553a3.75 3.75 0 0 1-2.652-4.593z"
      fill="currentColor"
    />
  </svg>
)
export const IconRotateCwSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRotatecw)
export default IconRotateCwSolid
