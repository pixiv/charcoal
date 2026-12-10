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
      d="M18.227 2.382a.75.75 0 0 1 .75.75v2.91h2.91a.75.75 0 0 1 0 1.5h-2.91v2.91a.75.75 0 0 1-1.5 0v-2.91h-2.91a.75.75 0 0 1 0-1.5h2.91v-2.91a.75.75 0 0 1 .75-.75M5.558 6.51a2.905 2.905 0 1 1 5.81 0 2.905 2.905 0 0 1-5.81 0m-3.103 3.56a.75.75 0 0 0 0 1.5h3.103v4.935L3.491 20.38a.75.75 0 1 0 1.324.706l2.087-3.914h3.123l2.087 3.914a.75.75 0 0 0 1.324-.706l-2.067-3.875v-4.936h3.103a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconBodyAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBodyadd)
export default IconBodyAddSolid
