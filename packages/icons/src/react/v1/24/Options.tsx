import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgOptions = (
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
      d="M4.645 7a3.502 3.502 0 0 1 6.71 0H20a1 1 0 1 1 0 2h-8.645a3.502 3.502 0 0 1-6.71 0H4a1 1 0 0 1 0-2zM8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m4.645 5.5a3.502 3.502 0 0 1 6.71 0H20a1 1 0 1 1 0 2h-.645a3.502 3.502 0 0 1-6.71 0H4a1 1 0 1 1 0-2zm4.855 1a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconOptions24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOptions)
export default IconOptions24
