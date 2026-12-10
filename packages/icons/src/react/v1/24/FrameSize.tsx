import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFrameSize = (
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
      d="M2 2v5a1 1 0 0 0 2 0V4h3a1 1 0 0 0 0-2zm20 0h-5a1 1 0 1 0 0 2h3v3a1 1 0 1 0 2 0zm0 20h-5a1 1 0 1 1 0-2h3v-3a1 1 0 1 1 2 0zM2 22h5a1 1 0 1 0 0-2H4v-3a1 1 0 1 0-2 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconFrameSize24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFrameSize)
export default IconFrameSize24
