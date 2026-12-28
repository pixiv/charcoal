import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFrame = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zM5.5 8.75A1.5 1.5 0 0 1 7 7.25h10a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFrameSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFrame)
export default IconFrameSolid
