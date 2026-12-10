import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPersonadd = (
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
      d="M11.119 4.838a3.712 3.712 0 1 0-5.25 5.25 3.712 3.712 0 0 0 5.25-5.25M7.77 12.459a5.68 5.68 0 0 0-5.682 5.682 2.87 2.87 0 0 0 2.871 2.871h7.082a2.87 2.87 0 0 0 2.87-2.87 5.68 5.68 0 0 0-5.682-5.683zM18 5.75a.75.75 0 0 1 .75.75v2.75h2.75a.75.75 0 0 1 0 1.5h-2.75v2.75a.75.75 0 0 1-1.5 0v-2.75H14.5a.75.75 0 0 1 0-1.5h2.75V6.5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconPersonAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPersonadd)
export default IconPersonAddSolid
