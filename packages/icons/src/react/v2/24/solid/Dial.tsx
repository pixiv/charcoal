import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDial = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M5.504 12.994a6.5 6.5 0 1 1 2.457 5.09l4.162-4.162a.75.75 0 1 0-1.06-1.06l-4.161 4.16a6.47 6.47 0 0 1-1.398-4.028m6.502-8.515a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m-7 2.897a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5M20.257 6.13a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0M6.251 20.125a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0m-4.147-5.751a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m21.049-1.244a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0m-2.902 6.999a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0"
      fill="currentColor"
    />
  </svg>
)
export const IconDialSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDial)
export default IconDialSolid
