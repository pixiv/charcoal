import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCamera = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      clipRule="evenodd"
      d="M13.828 5a2 2 0 0 0-1.414.586L10 8H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-3l-2.414-2.414A2 2 0 0 0 18.172 5zM16 11a6 6 0 1 0 0 12 6 6 0 0 0 0-12m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCamera32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCamera)
export default IconCamera32
