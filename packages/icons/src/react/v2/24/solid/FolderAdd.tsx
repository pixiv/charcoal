import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFolderadd = (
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
      d="M2.015 16.25A3.75 3.75 0 0 0 5.765 20h7.504a2.25 2.25 0 0 1 1.031-4.25h1.45V14.3a2.25 2.25 0 1 1 4.5 0v1.45h1.45q.145 0 .285.018V9.994a3.75 3.75 0 0 0-3.75-3.75h-5.339a1.25 1.25 0 0 1-.92-.404l-.873-.95a2.75 2.75 0 0 0-2.025-.889H5.765a3.75 3.75 0 0 0-3.75 3.75z"
      fill="currentColor"
    />
    <path
      d="M18 13.75a.75.75 0 0 1 .75.75v2.75h2.75a.75.75 0 0 1 0 1.5h-2.75v2.75a.75.75 0 0 1-1.5 0v-2.75H14.5a.75.75 0 0 1 0-1.5h2.75V14.5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconFolderAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFolderadd)
export default IconFolderAddSolid
