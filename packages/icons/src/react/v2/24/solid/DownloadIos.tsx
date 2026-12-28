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
      clipRule="evenodd"
      d="M7.75 6.5A3.75 3.75 0 0 0 4 10.25v8A3.75 3.75 0 0 0 7.75 22h8.5A3.75 3.75 0 0 0 20 18.25v-8a3.75 3.75 0 0 0-3.75-3.75zm1.28 4.47a.75.75 0 0 0-1.06 1.06l3.5 3.5a.75.75 0 0 0 1.06 0l3.5-3.5a.75.75 0 1 0-1.06-1.06l-2.22 2.22V2.5a.75.75 0 0 0-1.5 0v10.69z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconDownloadIosSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDownloadios)
export default IconDownloadIosSolid
