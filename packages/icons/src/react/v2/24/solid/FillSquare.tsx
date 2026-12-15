import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFillsquare = (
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
      d="M7 2.068a.75.75 0 0 1 1.06 0L15 9.007a1.54 1.54 0 0 1 0 2.177l-4.871 4.87a3.117 3.117 0 0 1-4.409 0l-2.965-2.965a3.117 3.117 0 0 1 0-4.409l4.898-4.898L7 3.128a.75.75 0 0 1 0-1.06m6.939 8a.04.04 0 0 1 0 .055l-1.354 1.353H3.454a1.62 1.62 0 0 1 .362-1.735l4.898-4.898z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M17 15.62a1.578 1.578 0 1 1-3.157 0c0-.872 1.579-2.96 1.579-2.96S17 14.748 17 15.62M3.213 5.253c.175-.472.45-.895.799-1.244z"
      fill="currentColor"
    />
    <path
      d="M3 17.55v-2.095l1.66 1.66a4.62 4.62 0 0 0 6.53 0l1.17-1.17a3.079 3.079 0 0 0 6.14-.326c0-.57-.228-1.122-.387-1.462a11 11 0 0 0-.63-1.14 19 19 0 0 0-.59-.883l-.363-.495a3.04 3.04 0 0 0-.47-3.693L11.114 3h6.436A3.45 3.45 0 0 1 21 6.45v11.1A3.45 3.45 0 0 1 17.55 21H6.45A3.45 3.45 0 0 1 3 17.55"
      fill="currentColor"
    />
  </svg>
)
export const IconFillSquareSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFillsquare)
export default IconFillSquareSolid
