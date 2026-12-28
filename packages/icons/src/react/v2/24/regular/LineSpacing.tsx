import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLineSpacing = (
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
      d="M7.77 7.18a.75.75 0 0 0 1.061-1.06l-2.8-2.8a.75.75 0 0 0-1.06 0l-2.8 2.8a.75.75 0 1 0 1.06 1.06L4.75 5.662v12.677l-1.519-1.52a.75.75 0 1 0-1.06 1.061l2.8 2.8a.75.75 0 0 0 1.06 0l2.8-2.8a.75.75 0 0 0-1.06-1.06L6.25 18.34V5.66zm3.98-2.43a.75.75 0 0 0 0 1.5h9.5a.75.75 0 0 0 0-1.5zm0 6.5a.75.75 0 0 0 0 1.5h9.5a.75.75 0 1 0 0-1.5zM11 18.5a.75.75 0 0 1 .75-.75h9.5a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconLineSpacing: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLineSpacing)
export default IconLineSpacing
