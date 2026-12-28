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
      d="M5.6 9.625a1 1 0 1 1 2 0 1 1 0 0 1-2 0m2.7 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0m2.7 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0m2.7 0a1 1 0 1 1 1.001 1H14.7a1 1 0 0 1-1-1m2.7 0a1 1 0 1 1 1.001 1h-.002a1 1 0 0 1-1-1M8.3 12.214a1 1 0 1 1 2 0 1 1 0 0 1-2 0m-2.7.001a1 1 0 1 1 2 0 1 1 0 0 1-2 0m5.4 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0m2.7 0a1 1 0 1 1 1.001 1H14.7a1 1 0 0 1-1-1m2.7 0a1 1 0 1 1 1.001 1h-.002a1 1 0 0 1-1-1m-1.097 4.355H8.698a.75.75 0 1 1 0-1.5h6.604a.75.75 0 0 1 0 1.5"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M5.75 4A3.75 3.75 0 0 0 2 7.75v8.5A3.75 3.75 0 0 0 5.75 20h12.5A3.75 3.75 0 0 0 22 16.25v-8.5A3.75 3.75 0 0 0 18.25 4zM3.5 7.75A2.25 2.25 0 0 1 5.75 5.5h12.5a2.25 2.25 0 0 1 2.25 2.25v8.5a2.25 2.25 0 0 1-2.25 2.25H5.75a2.25 2.25 0 0 1-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconKeyboard: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgKeyboard)
export default IconKeyboard
