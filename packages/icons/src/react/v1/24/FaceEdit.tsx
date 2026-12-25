import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFaceEdit = (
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
      d="M6.343 16.243a1 1 0 0 1 1.414 0 6 6 0 0 0 8.486 0 1 1 0 0 1 1.414 1.414 8 8 0 0 1-11.314 0 1 1 0 0 1 0-1.414M15 5a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2h-4a1 1 0 0 1-1-1M3 5a1 1 0 0 1 1-1h3.5A5.5 5.5 0 0 1 13 9.5V14a1 1 0 1 1-2 0V9.5A3.5 3.5 0 0 0 7.5 6H4a1 1 0 0 1-1-1"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M8 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
      fill="currentColor"
    />
  </svg>
)
export const IconFaceEdit24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFaceEdit)
export default IconFaceEdit24
