import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLock = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 10 12"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M1 12a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1v-1a4 4 0 1 1 8 0v1a1 1 0 0 1 1 1V11a1 1 0 0 1-1 1zm6-7.5v1H3v-1a2 2 0 1 1 4 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLockInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLock)
export default IconLockInline
