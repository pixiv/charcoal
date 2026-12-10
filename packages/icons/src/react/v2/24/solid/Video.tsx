import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgVideo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zm9.172 9.228a1.418 1.418 0 0 0 0-2.456l-4.37-2.523a1.418 1.418 0 0 0-2.127 1.228v5.046a1.418 1.418 0 0 0 2.128 1.228z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconVideoSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgVideo)
export default IconVideoSolid
