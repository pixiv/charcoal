import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLinkclear = (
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
      d="M9.225 2a.75.75 0 0 1 .75.75V4.6a.75.75 0 0 1-1.5 0V2.75a.75.75 0 0 1 .75-.75M3.607 3.607a.75.75 0 0 1 1.06 0l1.309 1.308a.75.75 0 0 1-1.06 1.061l-1.31-1.308a.75.75 0 0 1 0-1.06M2 9.225a.75.75 0 0 1 .75-.75H4.6a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75m16.65 5.55a.75.75 0 0 1 .75-.75h1.85a.75.75 0 0 1 0 1.5H19.4a.75.75 0 0 1-.75-.75m-.626 3.249a.75.75 0 0 1 1.06 0l1.309 1.308a.75.75 0 1 1-1.06 1.06l-1.309-1.307a.75.75 0 0 1 0-1.061m-3.249.626a.75.75 0 0 1 .75.75v1.85a.75.75 0 0 1-1.5 0V19.4a.75.75 0 0 1 .75-.75M13.012 4.304a4.779 4.779 0 1 1 6.758 6.759l-2.215 2.215a.75.75 0 0 1-1.061-1.06l2.216-2.216a3.279 3.279 0 1 0-4.637-4.637L11.4 8.038a.75.75 0 0 1-1.061-1.06zM4.307 19.768a4.78 4.78 0 0 0 6.758 0l2.238-2.238a.75.75 0 1 0-1.06-1.06l-2.238 2.237a3.279 3.279 0 0 1-4.637-4.637l2.162-2.163a.75.75 0 0 0-1.06-1.06l-2.163 2.162a4.78 4.78 0 0 0 0 6.759"
      fill="currentColor"
    />
  </svg>
)
export const IconLinkClear: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLinkclear)
export default IconLinkClear
