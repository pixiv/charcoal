import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBookmarkOff = (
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
      d="M7 9v18.24l9-4.5 9 4.5V9a3 3 0 0 0-3-3H10a3 3 0 0 0-3 3m2 15V9a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v15l-7-3.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBookmarkOff32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBookmarkOff)
export default IconBookmarkOff32
