import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUpload = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M16.97 9.78a.75.75 0 1 0 1.06-1.06l-5.5-5.5a.75.75 0 0 0-1.06 0l-5.5 5.5a.75.75 0 0 0 1.06 1.06l4.22-4.22V16a.75.75 0 0 0 1.5 0V5.56zM4 20.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H4.75a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconUpload: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUpload)
export default IconUpload
