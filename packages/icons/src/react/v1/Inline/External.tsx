import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgExternal = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={10}
    viewBox="0 0 10 10"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      d="M7 4.414 1.707 9.707A1 1 0 0 1 .293 8.293L5.586 3H2a1 1 0 0 1 0-2h7v7a1 1 0 1 1-2 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconExternalInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgExternal)
export default IconExternalInline
