import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgMessage = (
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
      d="m21 7.798-9 6-9-6V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM21 9.7V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.7l9 6z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconMessage24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMessage)
export default IconMessage24
