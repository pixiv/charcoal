import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSun = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.75 2a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0zm6.78 2.47a.75.75 0 0 1 0 1.06l-1 1a.75.75 0 1 1-1.06-1.06l1-1a.75.75 0 0 1 1.06 0M4.47 19.53a.75.75 0 0 1 0-1.06l1-1a.75.75 0 0 1 1.06 1.06l-1 1a.75.75 0 0 1-1.06 0m7.53-.28a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V20a.75.75 0 0 1 .75-.75M5.53 4.47a.75.75 0 0 0-1.06 1.06l1 1a.75.75 0 0 0 1.06-1.06zm14 15.06a.75.75 0 0 1-1.06 0l-1-1a.75.75 0 1 1 1.06-1.06l1 1a.75.75 0 0 1 0 1.06m.47-8.28a.75.75 0 0 0 0 1.5h1.5a.75.75 0 0 0 0-1.5zM1.25 12a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H2a.75.75 0 0 1-.75-.75m5 0a5.75 5.75 0 1 1 11.5 0 5.75 5.75 0 0 1-11.5 0"
      fill="currentColor"
    />
  </svg>
)
export const IconSunSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSun)
export default IconSunSolid
