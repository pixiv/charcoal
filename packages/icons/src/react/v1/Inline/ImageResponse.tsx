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
    height={10}
    viewBox="0 0 12 10"
    width={12}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M5.793.293a1 1 0 0 1 1.414 0L11.914 5 7.207 9.707a1 1 0 0 1-1.414-1.414L8.086 6H4a2 2 0 0 0-2 2v1a1 1 0 1 1-2 0V8a4 4 0 0 1 4-4h4.086L5.793 1.707a1 1 0 0 1 0-1.414"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageResponseInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageResponse)
export default IconImageResponseInline
