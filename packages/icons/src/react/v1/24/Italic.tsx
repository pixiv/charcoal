import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgItalic = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M16.5 4a1 1 0 1 1 0 2h-1.745l-3.429 12H12.5a1 1 0 1 1 0 2h-5a1 1 0 1 1 0-2h1.745l3.429-12H11.5a1 1 0 1 1 0-2z"
      fill="currentColor"
    />
  </svg>
)
export const IconItalic24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgItalic)
export default IconItalic24
