import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBodyedit = (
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
      d="M12.25 5a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0m3.25-1.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5M8.25 10A.75.75 0 0 1 9 9.25h13a.75.75 0 0 1 0 1.5h-3.25v5.862l2.254 4.227a.75.75 0 0 1-1.324.706l-2.556-4.795h-3.238l-2.558 4.795a.75.75 0 1 1-1.323-.706l2.245-4.21V10.75H9a.75.75 0 0 1-.75-.75m5.5.75v4.5h3.5v-4.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M6.965 6.826a.75.75 0 1 0 1.07-1.052l-2.75-2.8a.75.75 0 0 0-1.07 0l-2.75 2.8a.75.75 0 0 0 1.07 1.051L4 5.334V10a.75.75 0 0 0 1.5 0V5.334zM1.474 17.165a.75.75 0 0 1 1.061.01L4 18.665V14a.75.75 0 0 1 1.5 0v4.666l1.465-1.492a.75.75 0 1 1 1.07 1.052l-2.75 2.8a.75.75 0 0 1-1.07 0l-2.75-2.8a.75.75 0 0 1 .01-1.061"
      fill="currentColor"
    />
  </svg>
)
export const IconBodyEdit: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBodyedit)
export default IconBodyEdit
