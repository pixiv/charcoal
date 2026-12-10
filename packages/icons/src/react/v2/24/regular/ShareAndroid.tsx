import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShareandroid = (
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
      clipRule="evenodd"
      d="M14.5 5.5a3.25 3.25 0 1 1 .711 2.029L9.31 10.901a3.25 3.25 0 0 1 0 2.198l5.901 3.372a3.25 3.25 0 1 1-.642 1.36l-6.081-3.474a3.25 3.25 0 1 1 0-4.714l6.08-3.475A3.3 3.3 0 0 1 14.5 5.5m3.25-1.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5m0 13a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5M4.5 12A1.75 1.75 0 1 1 8 12a1.75 1.75 0 0 1-3.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShareAndroid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShareandroid)
export default IconShareAndroid
