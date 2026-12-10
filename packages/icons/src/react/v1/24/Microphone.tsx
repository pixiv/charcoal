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
    <path
      d="M12 2a4 4 0 0 0-4 4v6a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4"
      fill="currentColor"
    />
    <path
      d="M7 12a1 1 0 1 0-2 0 7 7 0 0 0 6 6.93V20H8.625a1 1 0 1 0 0 2h6.75a1 1 0 1 0 0-2H13v-1.07A7 7 0 0 0 19 12a1 1 0 1 0-2 0 5 5 0 0 1-10 0"
      fill="currentColor"
    />
  </svg>
)
export const IconMicrophone24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMicrophone)
export default IconMicrophone24
