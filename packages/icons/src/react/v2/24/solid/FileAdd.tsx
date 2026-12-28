import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFileadd = (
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
      d="M11.25 2v5.25A3.75 3.75 0 0 0 15 11h5v2.268a2.25 2.25 0 0 0-4.25 1.032v1.45H14.3a2.25 2.25 0 0 0 0 4.5h1.45v1.45q0 .153.02.3H7.75A3.75 3.75 0 0 1 4 18.25V5.75A3.75 3.75 0 0 1 7.75 2z"
      fill="currentColor"
    />
    <path
      d="M12.75 2.169V7.25A2.25 2.25 0 0 0 15 9.5h4.883a3.75 3.75 0 0 0-.962-1.702l-4.612-4.68a3.75 3.75 0 0 0-1.559-.95M18 13.75a.75.75 0 0 1 .75.75v2.75h2.75a.75.75 0 0 1 0 1.5h-2.75v2.75a.75.75 0 0 1-1.5 0v-2.75H14.5a.75.75 0 0 1 0-1.5h2.75V14.5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconFileAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFileadd)
export default IconFileAddSolid
