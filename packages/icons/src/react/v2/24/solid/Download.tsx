import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDownload = (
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
      d="M3.5 20c0 .69.56 1.25 1.25 1.25h14.5a1.25 1.25 0 1 0 0-2.5H4.75c-.69 0-1.25.56-1.25 1.25m9.75-6.857 2.947-2.947a1.136 1.136 0 1 1 1.607 1.608l-5 5a1.136 1.136 0 0 1-1.607 0l-5-5a1.136 1.136 0 1 1 1.607-1.607l2.946 2.946V3.75a1.25 1.25 0 1 1 2.5 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconDownloadSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDownload)
export default IconDownloadSolid
