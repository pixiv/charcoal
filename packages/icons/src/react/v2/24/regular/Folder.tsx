import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFolder = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2.015 16.25A3.75 3.75 0 0 0 5.765 20h12.47a3.75 3.75 0 0 0 3.75-3.75V9.994a3.75 3.75 0 0 0-3.75-3.75h-5.339a1.25 1.25 0 0 1-.92-.404l-.873-.95a2.75 2.75 0 0 0-2.025-.889H5.765a3.75 3.75 0 0 0-3.75 3.75zm3.75 2.25a2.25 2.25 0 0 1-2.25-2.25V7.751a2.25 2.25 0 0 1 2.25-2.25h3.313c.35 0 .684.147.92.404l.874.95a2.75 2.75 0 0 0 2.024.889h5.339a2.25 2.25 0 0 1 2.25 2.25v6.256a2.25 2.25 0 0 1-2.25 2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFolder: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFolder)
export default IconFolder
