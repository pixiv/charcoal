import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPencil = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 12 12"
    width={12}
    ref={ref}
    {...props}
  >
    <path
      d="M7.974 1.193a1 1 0 0 1 1.414 0l1.414 1.414a1 1 0 0 1 0 1.414l-1.06 1.061-2.829-2.828zM6.206 2.96 1.61 7.558l-.56 2.8a.5.5 0 0 0 .588.588l2.8-.56L9.035 5.79z"
      fill="currentColor"
    />
  </svg>
)
export const IconPencilInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPencil)
export default IconPencilInline
