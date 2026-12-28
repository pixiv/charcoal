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
      clipRule="evenodd"
      d="M5.869 4.838a3.712 3.712 0 1 1 5.25 5.25 3.712 3.712 0 0 1-5.25-5.25m4.189 1.06a2.212 2.212 0 1 0-3.129 3.129 2.212 2.212 0 0 0 3.129-3.129m-7.97 12.243a5.68 5.68 0 0 1 5.683-5.682h1.458a5.68 5.68 0 0 1 5.683 5.682 2.87 2.87 0 0 1-2.871 2.87H4.959a2.87 2.87 0 0 1-2.87-2.87m5.683-4.182a4.18 4.18 0 0 0-4.183 4.182c0 .757.614 1.37 1.371 1.37h7.082a1.37 1.37 0 0 0 1.37-1.37 4.18 4.18 0 0 0-4.182-4.182z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M18 5.75a.75.75 0 0 1 .75.75v2.75h2.75a.75.75 0 0 1 0 1.5h-2.75v2.75a.75.75 0 0 1-1.5 0v-2.75H14.5a.75.75 0 0 1 0-1.5h2.75V6.5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconPersonAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPersonadd)
export default IconPersonAdd
