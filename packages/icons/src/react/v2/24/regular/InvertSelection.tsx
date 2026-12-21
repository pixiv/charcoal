import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgInvertSelection = (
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
      d="M3.751 7.251a.75.75 0 0 1-.75-.75 3.5 3.5 0 0 1 3.5-3.5.75.75 0 1 1 0 1.5 2 2 0 0 0-2 2 .75.75 0 0 1-.75.75m0 9.502a.75.75 0 0 0-.75.75 3.5 3.5 0 0 0 3.5 3.5.75.75 0 0 0 0-1.5 2 2 0 0 1-2-2 .75.75 0 0 0-.75-.75m17.206.75a.75.75 0 0 0-1.5 0 2 2 0 0 1-2 2 .75.75 0 1 0 0 1.5 3.5 3.5 0 0 0 3.5-3.5M20.25 7.251a.75.75 0 0 0 .75-.75 3.5 3.5 0 0 0-3.5-3.5.75.75 0 0 0 0 1.5 2 2 0 0 1 2 2c0 .414.336.75.75.75M4.501 9.49a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0zm15.749-.75a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75M14.5 4.501a.75.75 0 0 0 0-1.5h-1a.75.75 0 0 0 0 1.5zm.735 15.752a.75.75 0 0 1-.75.75h-1a.75.75 0 1 1 0-1.5h1a.75.75 0 0 1 .75.75M4.501 13.487a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0zm15.706-.75a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75M10.5 4.501a.75.75 0 0 0 0-1.5h-1a.75.75 0 0 0 0 1.5zm.764 15.752a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75M9.25 7.25a2 2 0 0 0-2 2v5.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2v-5.5a2 2 0 0 0-2-2z"
      fill="currentColor"
    />
  </svg>
)
export const IconInvertSelection: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgInvertSelection)
export default IconInvertSelection
