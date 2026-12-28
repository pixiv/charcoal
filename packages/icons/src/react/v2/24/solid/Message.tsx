import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgMessage = (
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
      d="m2 8.415 8.956 4.692a2.25 2.25 0 0 0 2.088 0L22 8.415A4.45 4.45 0 0 0 17.55 4H6.45A4.45 4.45 0 0 0 2 8.415"
      fill="currentColor"
    />
    <path
      d="m22 10.109-8.26 4.326a3.75 3.75 0 0 1-3.48 0L2 10.11v5.441A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55z"
      fill="currentColor"
    />
  </svg>
)
export const IconMessageSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMessage)
export default IconMessageSolid
