import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTransform = (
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
      d="M3.75 14.958V9.042a2.5 2.5 0 1 1 3.025-3.758 1 1 0 0 1 .119-.026L17.099 3.8a2.501 2.501 0 1 1 3.151 3.086v10.229A2.501 2.501 0 1 1 17.1 20.2L6.893 18.743a1 1 0 0 1-.119-.027 2.5 2.5 0 1 1-3.025-3.758M18.5 4.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0m-1.366.81a2.5 2.5 0 0 0 1.616 1.576v10.229a2.5 2.5 0 0 0-1.616 1.575L7.25 17.278v-.028a2.5 2.5 0 0 0-2-2.45V9.2a2.5 2.5 0 0 0 2-2.45v-.028zM3.75 6.75a1 1 0 1 1 2 0 1 1 0 0 1-2 0M19.5 18.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2M3.75 17.25a1 1 0 1 1 2 0 1 1 0 0 1-2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTransform: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTransform)
export default IconTransform
