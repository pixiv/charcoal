import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgError = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12 4a2 2 0 0 0-2 2v6.5a2 2 0 1 0 4 0V6a2 2 0 0 0-2-2m2.25 13.75a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconError24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgError)
export default IconError24
