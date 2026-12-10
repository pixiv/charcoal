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
      d="M12 1.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V2a.75.75 0 0 1 .75-.75m7.53 3.22a.75.75 0 0 1 0 1.06l-1 1a.75.75 0 1 1-1.06-1.06l1-1a.75.75 0 0 1 1.06 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M6.25 12a5.75 5.75 0 1 1 11.5 0 5.75 5.75 0 0 1-11.5 0M12 7.75a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 0 0 0-8.5"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M4.47 18.47a.75.75 0 1 0 1.06 1.06l1-1a.75.75 0 1 0-1.06-1.06zM12.75 20a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0zM4.47 4.47a.75.75 0 0 1 1.06 0l1 1a.75.75 0 0 1-1.06 1.06l-1-1a.75.75 0 0 1 0-1.06m14 15.06a.75.75 0 1 0 1.06-1.06l-1-1a.75.75 0 1 0-1.06 1.06zm.78-7.53a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H20a.75.75 0 0 1-.75-.75M2 11.25a.75.75 0 0 0 0 1.5h1.5a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconSun: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSun)
export default IconSun
