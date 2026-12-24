import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUpload = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M16.197 9.804a1.136 1.136 0 0 0 1.607-1.607l-5-5a1.136 1.136 0 0 0-1.607 0l-5 5a1.136 1.136 0 1 0 1.607 1.607l2.946-2.947v8.393a1.25 1.25 0 1 0 2.5 0V6.857zM3.5 19.75c0-.69.56-1.25 1.25-1.25h14.5a1.25 1.25 0 1 1 0 2.5H4.75c-.69 0-1.25-.56-1.25-1.25"
      fill="currentColor"
    />
  </svg>
)
export const IconUploadSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUpload)
export default IconUploadSolid
