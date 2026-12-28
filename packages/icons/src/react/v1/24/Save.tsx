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
      d="M7.293 10.293 12 15l4.707-4.707a1 1 0 0 0-1.414-1.414L13 11.172V4a1 1 0 1 0-2 0v7.172L8.707 8.879a1 1 0 0 0-1.414 1.414M7 19a1 1 0 0 1-1-1v-6H4v6a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-6h-2v6a1 1 0 0 1-1 1z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSave24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSave)
export default IconSave24
