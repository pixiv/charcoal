import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSquaredashresize = (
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
      d="M3.751 7.376a1.125 1.125 0 0 1-1.125-1.125 3.625 3.625 0 0 1 3.625-3.625 1.125 1.125 0 0 1 0 2.25c-.76 0-1.375.616-1.375 1.375 0 .622-.504 1.125-1.125 1.125m0 9.253c-.621 0-1.125.503-1.125 1.125a3.625 3.625 0 0 0 3.625 3.625 1.125 1.125 0 0 0 0-2.25c-.76 0-1.375-.616-1.375-1.375 0-.622-.504-1.125-1.125-1.125M21.375 6.251a1.125 1.125 0 0 1-2.25 0c0-.759-.616-1.375-1.375-1.375a1.125 1.125 0 0 1 0-2.25 3.625 3.625 0 0 1 3.625 3.625M3.751 8.625c.621 0 1.125.504 1.125 1.125v.5a1.125 1.125 0 0 1-2.25 0v-.5c0-.621.504-1.125 1.125-1.125M21.375 9.75a1.125 1.125 0 0 0-2.25 0v.5a1.125 1.125 0 0 0 2.25 0zm-6-5.999c0 .622-.504 1.125-1.125 1.125h-.5a1.125 1.125 0 0 1 0-2.25h.5c.621 0 1.125.504 1.125 1.125M3.751 12.625c.621 0 1.125.504 1.125 1.125v.5a1.125 1.125 0 0 1-2.25 0v-.5c0-.621.504-1.125 1.125-1.125m7.624-8.874c0 .622-.504 1.125-1.125 1.125h-.5a1.125 1.125 0 1 1 0-2.25h.5c.621 0 1.125.504 1.125 1.125M10.25 21.378a1.125 1.125 0 0 0 0-2.25h-.5a1.125 1.125 0 0 0 0 2.25zm7.799-7.638a.75.75 0 1 0 0 1.5h1.72l-4.529 4.53v-1.721a.75.75 0 0 0-1.5 0v3.46c0 .415.336.75.75.75h3.461a.75.75 0 0 0 0-1.5h-1.58l4.389-4.387v1.58a.75.75 0 0 0 1.5 0V14.49a.75.75 0 0 0-.75-.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconSquareDashResizeSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSquaredashresize)
export default IconSquareDashResizeSolid
