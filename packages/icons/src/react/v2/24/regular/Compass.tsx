import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCompass = (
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
    <path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M13.91 7.336c1.679-.474 3.228 1.075 2.754 2.755l-1.107 3.924a2.23 2.23 0 0 1-1.542 1.542l-3.924 1.107c-1.68.474-3.23-1.075-2.755-2.755l1.107-3.924a2.23 2.23 0 0 1 1.542-1.542zm1.31 2.347a.733.733 0 0 0-.903-.904l-3.924 1.108a.73.73 0 0 0-.506.506l-1.108 3.924a.733.733 0 0 0 .904.904l3.924-1.108a.73.73 0 0 0 .506-.506z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m10-8.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCompass: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCompass)
export default IconCompass
