import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgExpand = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9 12V9h3a1 1 0 1 0 0-2H7v5a1 1 0 1 0 2 0m11-3h3v3a1 1 0 1 0 2 0V7h-5a1 1 0 1 0 0 2M9 23h3a1 1 0 1 1 0 2H7v-5a1 1 0 1 1 2 0zm14-3v3h-3a1 1 0 1 0 0 2h5v-5a1 1 0 1 0-2 0"
      fill="currentColor"
    />
  </svg>
)
export const IconExpand32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgExpand)
export default IconExpand32
