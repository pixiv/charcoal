import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShopping = (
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
      d="M8.262 5.746a3.744 3.744 0 0 1 7.488 0v1.156h.496a3.75 3.75 0 0 1 3.75 3.75v7.596a3.75 3.75 0 0 1-3.75 3.75H7.754a3.75 3.75 0 0 1-3.75-3.75v-7.596a3.75 3.75 0 0 1 3.75-3.75h.508zm0 2.656v2.33a.75.75 0 0 0 1.5 0v-2.33h4.488v2.33a.75.75 0 0 0 1.5 0v-2.33h.496a2.25 2.25 0 0 1 2.25 2.25v7.596a2.25 2.25 0 0 1-2.25 2.25H7.754a2.25 2.25 0 0 1-2.25-2.25v-7.596a2.25 2.25 0 0 1 2.25-2.25zm5.988-1.5H9.762V5.746a2.244 2.244 0 0 1 4.488 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShopping: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShopping)
export default IconShopping
