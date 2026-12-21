import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAddModel = (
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
    <path d="M14 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M6 8a1 1 0 0 1 1-1h10a1 1 0 1 1 0 2h-2.5v8a1 1 0 1 1-2 0v-4h-1v4a1 1 0 1 1-2 0V9H7a1 1 0 0 1-1-1m5.5 1v2h1V9z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M6 11a1 1 0 0 0-.949.684l-3 9A1 1 0 0 0 3 22h18a1 1 0 0 0 .949-1.316l-3-9A1 1 0 0 0 18 11h-.5a1 1 0 0 0-.23 1.973L19.613 20H4.387l2.343-7.026A1 1 0 0 0 6.5 11z"
      fill="currentColor"
    />
  </svg>
)
export const IconAddModel24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAddModel)
export default IconAddModel24
