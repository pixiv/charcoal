import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgReadHorizontalRight = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M5 9a4 4 0 014-4h14a4 4 0 014 4v14a4 4 0 01-4 4H9a4 4 0 01-4-4V9zm4-2a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H9z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M22.707 15.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L19.586 17H10a1 1 0 110-2h9.586l-2.293-2.293a1 1 0 011.414-1.414l4 4z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconReadHorizontalRight32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgReadHorizontalRight)
export default IconReadHorizontalRight32
