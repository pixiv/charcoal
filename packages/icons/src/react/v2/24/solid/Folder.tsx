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
      d="M2.015 16.25A3.75 3.75 0 0 0 5.765 20h12.47a3.75 3.75 0 0 0 3.75-3.75V9.994a3.75 3.75 0 0 0-3.75-3.75h-5.339a1.25 1.25 0 0 1-.92-.404l-.873-.95a2.75 2.75 0 0 0-2.025-.889H5.765a3.75 3.75 0 0 0-3.75 3.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconFolderSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFolder)
export default IconFolderSolid
