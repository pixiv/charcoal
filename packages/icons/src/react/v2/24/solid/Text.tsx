import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgText = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3.75 6.25A2.25 2.25 0 0 1 6 4h12a2.25 2.25 0 0 1 2.25 2.25V7.5a1.25 1.25 0 1 1-2.5 0v-1h-4.5v13H15a1.25 1.25 0 1 1 0 2.5H9a1.25 1.25 0 1 1 0-2.5h1.75v-13h-4.5v1a1.25 1.25 0 1 1-2.5 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconTextSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgText)
export default IconTextSolid
