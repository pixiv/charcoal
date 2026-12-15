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
      d="M5.765 18.5a2.25 2.25 0 0 1-2.25-2.25V7.751a2.25 2.25 0 0 1 2.25-2.25h3.313c.35 0 .684.147.92.404l.874.95a2.75 2.75 0 0 0 2.024.889h5.339a2.25 2.25 0 0 1 2.25 2.25v5.756H21.7q.145 0 .285.018V9.994a3.75 3.75 0 0 0-3.75-3.75h-5.339a1.25 1.25 0 0 1-.92-.404l-.873-.95a2.75 2.75 0 0 0-2.025-.889H5.765a3.75 3.75 0 0 0-3.75 3.75v8.5A3.75 3.75 0 0 0 5.765 20h7.504a2.25 2.25 0 0 1-1.163-1.5z"
      fill="currentColor"
    />
    <path
      d="M18 22.45a.75.75 0 0 1-.75-.75v-2.95H14.3a.75.75 0 1 1 0-1.5h2.95V14.3a.75.75 0 0 1 1.5 0v2.95h2.95a.75.75 0 1 1 0 1.5h-2.95v2.95a.75.75 0 0 1-.75.75"
      fill="currentColor"
    />
  </svg>
)
export const IconFolderAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFolderadd)
export default IconFolderAdd
