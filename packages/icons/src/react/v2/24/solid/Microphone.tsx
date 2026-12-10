import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgMicrophone = (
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
    <path d="M7 6.538a5 5 0 1 1 10 0v4.5a5 5 0 0 1-10 0z" fill="currentColor" />
    <path
      d="M4.816 12.278a.75.75 0 0 1 .925.52 6.503 6.503 0 0 0 12.518 0 .75.75 0 0 1 1.445.404 8.01 8.01 0 0 1-6.954 5.801v2.247H15a.75.75 0 1 1 0 1.5H9a.75.75 0 0 1 0-1.5h2.25v-2.247a8.01 8.01 0 0 1-6.954-5.8.75.75 0 0 1 .52-.925"
      fill="currentColor"
    />
  </svg>
)
export const IconMicrophoneSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMicrophone)
export default IconMicrophoneSolid
