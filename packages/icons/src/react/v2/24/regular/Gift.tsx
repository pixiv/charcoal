import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgGift = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.83 4.182 12 6.512l-.83-2.33a2.673 2.673 0 0 0-3.862-1.414c-1.867 1.087-1.74 3.825.22 4.734L8.601 8H5a1.75 1.75 0 0 0-1.75 1.75V12c0 .698.409 1.3 1 1.582V18A3.75 3.75 0 0 0 8 21.75h8A3.75 3.75 0 0 0 19.75 18v-4.418c.591-.281 1-.884 1-1.582V9.75A1.75 1.75 0 0 0 19 8h-3.6l1.072-.498c1.96-.909 2.087-3.647.22-4.734a2.673 2.673 0 0 0-3.863 1.414m-4.767-.118a1.173 1.173 0 0 1 1.695.62l.937 2.634-2.536-1.176a1.173 1.173 0 0 1-.097-2.078m7.778 2.078-2.535 1.176.937-2.633a1.173 1.173 0 1 1 1.598 1.457M5.75 18v-4.25h5.5v6.5H8A2.25 2.25 0 0 1 5.75 18m7 2.25H16A2.25 2.25 0 0 0 18.25 18v-4.25h-5.5zm0-8H19a.25.25 0 0 0 .25-.25V9.75A.25.25 0 0 0 19 9.5h-6.25zm-1.5-2.75H5a.25.25 0 0 0-.25.25V12c0 .138.112.25.25.25h6.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconGift: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGift)
export default IconGift
