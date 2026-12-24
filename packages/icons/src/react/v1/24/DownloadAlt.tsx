import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDownloadAlt = (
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
      d="M6.5 19.125a4.5 4.5 0 0 1-.375-8.985 7 7 0 0 1 13.738 1.444A4 4 0 0 1 18 19.124zM10.028 9.5v2.389h-2.28a.5.5 0 0 0-.364.844L12.371 18l5.048-5.265a.5.5 0 0 0-.36-.846h-2.344V9.5a.5.5 0 0 0-.5-.5h-3.687a.5.5 0 0 0-.5.5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconDownloadAlt24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDownloadAlt)
export default IconDownloadAlt24
