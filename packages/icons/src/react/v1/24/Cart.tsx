import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCart = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3 3a1 1 0 0 0 0 2h2.151L7.02 16.325A2 2 0 0 0 8.992 18H9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3h7.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3H18a1 1 0 1 0 0-2H8.992l-.166-1.007 9.362-.884A2 2 0 0 0 20 12.117V8a2 2 0 0 0-2-2H7.343l-.218-1.325A2 2 0 0 0 5.15 3z"
      fill="currentColor"
    />
  </svg>
)
export const IconCart24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCart)
export default IconCart24
