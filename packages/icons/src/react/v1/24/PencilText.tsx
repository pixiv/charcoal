import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPencilText = (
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
      d="M3 4a1 1 0 0 1 1-1h11a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1m0 4a1 1 0 0 1 1-1h7a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2zm1.916 10.162.816-3.872 7.635-7.247 4.47 4.242-7.636 7.248-4.078.774c-.718.137-1.35-.464-1.207-1.145m14.411-8.291 1.529-1.452a1.88 1.88 0 0 0 0-2.753l-1.569-1.49a2.13 2.13 0 0 0-2.9 0l-1.53 1.452z"
      fill="currentColor"
    />
  </svg>
)
export const IconPencilText24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPencilText)
export default IconPencilText24
