import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPause = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m7.5-3.825c.456 0 .825.37.825.825v6a.825.825 0 0 1-1.65 0V9c0-.456.37-.825.825-.825M15.325 9a.825.825 0 0 0-1.65 0v6a.825.825 0 0 0 1.65 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPauseSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPause)
export default IconPauseSolid
