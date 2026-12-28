import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgGradient = (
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
    <path d="M13 16.5h3v3h-3zm0-6h3v3h-3z" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M6.45 3A3.45 3.45 0 0 0 3 6.45v11.1A3.45 3.45 0 0 0 6.45 21h11.1A3.45 3.45 0 0 0 21 17.55V6.45A3.45 3.45 0 0 0 17.55 3zm.3 1.5H10v3H7v3h3v3H7v3h3v3H6.75a2.25 2.25 0 0 1-2.25-2.25V6.75A2.25 2.25 0 0 1 6.75 4.5m6.25 12h-3v-3h3zm0-9v3h-3v-3zm0 0v-3h3v3z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconGradientSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGradient)
export default IconGradientSolid
