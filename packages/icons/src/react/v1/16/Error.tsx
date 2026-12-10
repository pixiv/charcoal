import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgError = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9 3.5a1 1 0 0 0-2 0v5a1 1 0 0 0 2 0zm-1 10A1.25 1.25 0 1 0 8 11a1.25 1.25 0 0 0 0 2.5"
      fill="currentColor"
    />
  </svg>
)
export const IconError16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgError)
export default IconError16
