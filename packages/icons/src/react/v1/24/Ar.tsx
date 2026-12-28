import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAr = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 2h5a1 1 0 0 1 0 2H4v3a1 1 0 0 1-2 0zm20 0v5a1 1 0 1 1-2 0V4h-3a1 1 0 1 1 0-2zm0 20h-5a1 1 0 1 1 0-2h3v-3a1 1 0 1 1 2 0zM2 22v-5a1 1 0 1 1 2 0v3h3a1 1 0 1 1 0 2zm9.5-16.866a1 1 0 0 1 1 0l5.196 3a1 1 0 0 1 .5.866v6a1 1 0 0 1-.5.866l-5.196 3a1 1 0 0 1-1 0l-5.196-3a1 1 0 0 1-.5-.866V9a1 1 0 0 1 .5-.866zm-3.696 5.598v3.69L11 16.269v-3.69zM13 12.577v3.69l3.196-1.844v-3.691zM15.196 9 12 10.845 8.804 9 12 7.155z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAr24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAr)
export default IconAr24
