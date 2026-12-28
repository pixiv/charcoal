import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgKeyboard = (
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
      d="M5.75 4A3.75 3.75 0 0 0 2 7.75v8.5A3.75 3.75 0 0 0 5.75 20h12.5A3.75 3.75 0 0 0 22 16.25v-8.5A3.75 3.75 0 0 0 18.25 4zm9.553 12.57H8.698a.75.75 0 1 1 0-1.5h6.605a.75.75 0 0 1 0 1.5M6.6 8.624a1 1 0 1 0 0 2 1 1 0 0 0 0-2m2.7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m2.7 0a1 1 0 1 0 0 2 1 1 0 1 0 0-2m2.7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m2.7 0a1 1 0 1 0 0 2 1 1 0 1 0 0-2m-8.1 2.589a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2.7 0a1 1 0 1 0 0 2.001 1 1 0 0 0 0-2m5.4 0a1 1 0 0 0 0 2 1 1 0 1 0 0-2m2.7 0a1 1 0 0 0 0 2 1 1 0 0 0 0-2m2.7 0a1 1 0 0 0 0 2 1 1 0 1 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconKeyboardSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgKeyboard)
export default IconKeyboardSolid
