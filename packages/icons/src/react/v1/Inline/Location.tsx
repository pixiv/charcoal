import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLocation = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 10 12"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M10 5c0 2.761-5 7-5 7S0 7.761 0 5a5 5 0 0 1 10 0M7 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLocationInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLocation)
export default IconLocationInline
