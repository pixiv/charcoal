import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHorizontalWriting = (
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
      d="M6.667 6.667a1.333 1.333 0 1 0 0 2.666h18.666a1.333 1.333 0 0 0 0-2.666zm0 5.333a1.333 1.333 0 1 0 0 2.667h10.666a1.333 1.333 0 0 0 0-2.667zm-1.334 6.667c0-.737.597-1.334 1.334-1.334h18.666a1.333 1.333 0 0 1 0 2.667H6.667a1.333 1.333 0 0 1-1.334-1.333m1.334 4a1.333 1.333 0 0 0 0 2.666h10.666a1.333 1.333 0 0 0 0-2.666z"
      fill="currentColor"
    />
  </svg>
)
export const IconHorizontalWriting32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHorizontalWriting)
export default IconHorizontalWriting32
