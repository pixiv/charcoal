import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCloud = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M16.543 19.056H6.629l-.053-.002h-.045A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.415 5.415 0 0 1-1.263 10.644zm-4.55-12.612a5.4 5.4 0 0 0-5.319 4.48.75.75 0 0 1-.622.614 3.028 3.028 0 0 0 .558 6.015l.084.003h9.972l.03-.002a3.913 3.913 0 0 0 .64-7.751.75.75 0 0 1-.525-.397 5.4 5.4 0 0 0-4.818-2.962"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCloud: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloud)
export default IconCloud
