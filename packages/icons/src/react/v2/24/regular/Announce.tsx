import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAnnounce = (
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
      clipRule="evenodd"
      d="m8.887 5.631 6.429-2.73a1.75 1.75 0 0 1 2.434 1.61v2.814a3.751 3.751 0 0 1 0 7.35v1.835a1.75 1.75 0 0 1-2.413 1.62l-4.643-1.9.691 1.607a2.75 2.75 0 0 1-1.478 3.63l-.057.024a2.75 2.75 0 0 1-3.579-1.468L3.905 14.45a2.75 2.75 0 0 1-.914-2.048V8.72a2.75 2.75 0 0 1 2.467-2.735zm7.363-1.12a.25.25 0 0 0-.348-.23l-6.075 2.58v7.394l6.078 2.487a.25.25 0 0 0 .345-.232zm-7.923 9.416v-6.73l-2.715.28a1.25 1.25 0 0 0-1.121 1.244v3.682c0 .64.484 1.177 1.121 1.243zm9.423-.805a2.251 2.251 0 0 0 0-4.244zM5.844 15.178l2.892.3 1.272 2.952a1.25 1.25 0 0 1-.672 1.65l-.058.024a1.25 1.25 0 0 1-1.626-.667z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAnnounce: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAnnounce)
export default IconAnnounce
