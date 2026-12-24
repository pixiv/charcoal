import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCollection = (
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
      d="M20 7a2 2 0 0 1 2 2v6a2 2 0 0 1-1.796 1.99L20 17h-6l-.204-.01a2 2 0 0 1-1.785-1.786L12 15V9a2 2 0 0 1 2-2zm-6 8h6V9h-6z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9l.01.204a2 2 0 0 0 1.786 1.785L5 16h1v-2H5V5h9v1h2z"
      fill="currentColor"
    />
    <path
      d="M9 11a2 2 0 0 0-2 2v6l.01.204a2 2 0 0 0 1.786 1.785L9 21h6l.204-.01A2 2 0 0 0 17 19v-1h-2v1H9v-6h2v-2z"
      fill="currentColor"
    />
  </svg>
)
export const IconCollection24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCollection)
export default IconCollection24
