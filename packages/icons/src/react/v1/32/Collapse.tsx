import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCollapse = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      d="M21 11h3a1 1 0 1 1 0 2h-5V8a1 1 0 1 1 2 0zM8 21h3v3a1 1 0 1 0 2 0v-5H8a1 1 0 1 0 0 2m13 3v-3h3a1 1 0 1 0 0-2h-5v5a1 1 0 1 0 2 0M11 8v3H8a1 1 0 1 0 0 2h5V8a1 1 0 1 0-2 0"
      fill="currentColor"
    />
  </svg>
)
export const IconCollapse32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCollapse)
export default IconCollapse32
