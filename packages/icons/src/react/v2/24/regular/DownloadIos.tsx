import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDownloadios = (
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
      d="M7.97 10.97a.75.75 0 0 1 1.06 0l2.22 2.22V3a.75.75 0 0 1 1.5 0v10.19l2.22-2.22a.75.75 0 1 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 0 1 0-1.06"
      fill="currentColor"
    />
    <path
      d="M5.25 10.25A2.25 2.25 0 0 1 7.5 8H8a.75.75 0 1 0 0-1.5h-.5a3.75 3.75 0 0 0-3.75 3.75v8A3.75 3.75 0 0 0 7.5 22h9a3.75 3.75 0 0 0 3.75-3.75v-8A3.75 3.75 0 0 0 16.5 6.5H16A.75.75 0 0 0 16 8h.5a2.25 2.25 0 0 1 2.25 2.25v8a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25z"
      fill="currentColor"
    />
  </svg>
)
export const IconDownloadIos: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDownloadios)
export default IconDownloadIos
