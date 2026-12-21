import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArchive = (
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
      d="M8.75 13a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M4.75 3A1.75 1.75 0 0 0 3 4.75V7c0 .698.408 1.3.999 1.58v8.666a3.75 3.75 0 0 0 3.75 3.75h8.502a3.75 3.75 0 0 0 3.75-3.75V8.581A1.75 1.75 0 0 0 21 7V4.75A1.75 1.75 0 0 0 19.25 3zm13.751 5.75H5.5v8.496a2.25 2.25 0 0 0 2.25 2.25h8.502a2.25 2.25 0 0 0 2.25-2.25zm.749-1.5A.25.25 0 0 0 19.5 7V4.75a.25.25 0 0 0-.25-.25H4.75a.25.25 0 0 0-.25.25V7c0 .138.112.25.25.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArchive: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArchive)
export default IconArchive
