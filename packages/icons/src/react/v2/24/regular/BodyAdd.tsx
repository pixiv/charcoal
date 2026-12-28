import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBodyadd = (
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
      d="M18.227 2.382a.75.75 0 0 1 .75.75v2.91h2.91a.75.75 0 0 1 0 1.5h-2.91v2.91a.75.75 0 0 1-1.5 0v-2.91h-2.91a.75.75 0 0 1 0-1.5h2.91v-2.91a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M8.464 3.604a2.905 2.905 0 1 0 0 5.81 2.905 2.905 0 0 0 0-5.81M7.059 6.51a1.405 1.405 0 1 1 2.81 0 1.405 1.405 0 0 1-2.81 0m-4.604 3.56a.75.75 0 1 0 0 1.5h3.103v4.935L3.491 20.38a.75.75 0 1 0 1.324.706l2.087-3.913h3.123l2.087 3.913a.75.75 0 0 0 1.324-.706l-2.067-3.875v-4.936h3.103a.75.75 0 0 0 0-1.5zm4.603 5.602V11.57h2.81v4.103z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBodyAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBodyadd)
export default IconBodyAdd
