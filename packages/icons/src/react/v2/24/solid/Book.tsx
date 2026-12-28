import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBook = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M19.979 4.752v12.233c0 .402-.15.79-.422 1.085l-.168.183a.73.73 0 0 0 .093 1.074c1.126.869.512 2.672-.91 2.672H7.215a3.215 3.215 0 0 1-3.214-3.291V5.752a3.75 3.75 0 0 1 3.75-3.75h9.477a2.75 2.75 0 0 1 2.75 2.75M7.216 17.07H18.44l-.155.17a2.23 2.23 0 0 0 .26 3.26H7.217a1.715 1.715 0 0 1 0-3.43M8.25 7A.75.75 0 0 1 9 6.25h6a.75.75 0 0 1 0 1.5H9A.75.75 0 0 1 8.25 7m0 4a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBookSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBook)
export default IconBookSolid
