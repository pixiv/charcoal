import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgInvoice = (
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
      d="M5 22a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10h4v4a3 3 0 0 1-3 3zm13-3a1 1 0 0 0 2 0v-2h-2zM6 14a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 6 14m.5 1.5a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zM6 18a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 6 18M9 6a.5.5 0 0 0-1 0v.5h-.75a1.25 1.25 0 1 0 0 2.5h2.5a.25.25 0 0 1 0 .5H7a.5.5 0 0 0 0 1h1v.5a.5.5 0 0 0 1 0v-.5h.75a1.25 1.25 0 1 0 0-2.5h-2.5a.25.25 0 0 1 0-.5H10a.5.5 0 0 0 0-1H9z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconInvoice24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgInvoice)
export default IconInvoice24
