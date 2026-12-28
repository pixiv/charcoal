import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgList = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3 6.543a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m5-2.75a1.25 1.25 0 1 0 0 2.5h13.5a1.25 1.25 0 1 0 0-2.5zm0 6.957a1.25 1.25 0 1 0 0 2.5h13.5a1.25 1.25 0 1 0 0-2.5zm-1.25 8.207c0-.69.56-1.25 1.25-1.25h13.5a1.25 1.25 0 0 1 0 2.5H8c-.69 0-1.25-.56-1.25-1.25M4.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0M3 20.457a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"
      fill="currentColor"
    />
  </svg>
)
export const IconListSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgList)
export default IconListSolid
