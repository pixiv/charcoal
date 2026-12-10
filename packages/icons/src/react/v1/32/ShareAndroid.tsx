import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShareAndroid = (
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
      d="M18.49 11.21l-6.556 4.034a3.01 3.01 0 010 1.262l6.556 4.035a3 3 0 11-1.049 1.703l-6.556-4.035a3 3 0 110-4.668l6.557-4.035a3 3 0 111.049 1.703z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShareAndroid32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShareAndroid)
export default IconShareAndroid32
