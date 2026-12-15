import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImageResponse = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M7.793 3.293a1 1 0 0 1 1.414 0L13.914 8l-4.707 4.707a1 1 0 0 1-1.414-1.414L10.086 9H6a2 2 0 0 0-2 2v1a1 1 0 1 1-2 0v-1a4 4 0 0 1 4-4h4.086L7.793 4.707a1 1 0 0 1 0-1.414"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageResponse16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageResponse)
export default IconImageResponse16
