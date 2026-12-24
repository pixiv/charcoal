import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShrink = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M21.384 2.616a1.25 1.25 0 0 1 0 1.768l-2.98 2.98h1.73a1.25 1.25 0 1 1 0 2.5h-4.748c-.69 0-1.25-.56-1.25-1.25V3.866a1.25 1.25 0 1 1 2.5 0v1.73l2.98-2.98a1.25 1.25 0 0 1 1.768 0M9.864 8.614c0 .69-.56 1.25-1.25 1.25H3.866a1.25 1.25 0 0 1 0-2.5h1.73l-2.98-2.98a1.25 1.25 0 1 1 1.768-1.768l2.98 2.98v-1.73a1.25 1.25 0 0 1 2.5 0zm4.272 6.772c0-.69.56-1.25 1.25-1.25h4.748a1.25 1.25 0 1 1 0 2.5h-1.73l2.98 2.98a1.25 1.25 0 0 1-1.768 1.768l-2.98-2.98v1.73a1.25 1.25 0 0 1-2.5 0zm-4.272 0c0-.69-.56-1.25-1.25-1.25H3.866a1.25 1.25 0 1 0 0 2.5h1.73l-2.98 2.98a1.25 1.25 0 0 0 1.768 1.768l2.98-2.98v1.73a1.25 1.25 0 1 0 2.5 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconShrinkSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShrink)
export default IconShrinkSolid
