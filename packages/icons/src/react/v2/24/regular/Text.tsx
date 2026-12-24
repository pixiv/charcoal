import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgText = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M4.25 5.5c0-.966.784-1.75 1.75-1.75h12c.966 0 1.75.784 1.75 1.75v1.25a.75.75 0 0 1-1.5 0V5.5a.25.25 0 0 0-.25-.25h-5.25v14H15a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5h2.25v-14H6a.25.25 0 0 0-.25.25v1.25a.75.75 0 0 1-1.5 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconText: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgText)
export default IconText
