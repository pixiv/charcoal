import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSave = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M7.293 10.293L12 15l4.707-4.707a1 1 0 00-1.414-1.414L13 11.172V4a1 1 0 10-2 0v7.172L8.707 8.879a1 1 0 00-1.414 1.414zM7 19a1 1 0 01-1-1v-6H4v6a3 3 0 003 3h10a3 3 0 003-3v-6h-2v6a1 1 0 01-1 1H7z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSave24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSave)
export default IconSave24
