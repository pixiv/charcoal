import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlart = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M8 2a4 4 0 0 0-4 4v11h16V6a4 4 0 0 0-4-4zm0 2a2 2 0 0 0-2 2v1a1 1 0 0 0 2 0V6h2a1 1 0 1 0 0-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M2 20a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"
      fill="currentColor"
    />
  </svg>
)
export const IconAlart24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlart)
export default IconAlart24
