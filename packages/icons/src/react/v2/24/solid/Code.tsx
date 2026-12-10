import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCode = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.271 1.78a1.25 1.25 0 0 1 .95 1.491l-4 18a1.25 1.25 0 1 1-2.441-.542l4-18a1.25 1.25 0 0 1 1.491-.95M7.884 6.116a1.25 1.25 0 0 1 0 1.768L3.768 12l4.116 4.116a1.25 1.25 0 0 1-1.768 1.768l-5-5a1.25 1.25 0 0 1 0-1.768l5-5a1.25 1.25 0 0 1 1.768 0m8.232 0a1.25 1.25 0 0 1 1.768 0l5 5a1.25 1.25 0 0 1 0 1.768l-5 5a1.25 1.25 0 1 1-1.768-1.768L20.232 12l-4.116-4.116a1.25 1.25 0 0 1 0-1.768"
      fill="currentColor"
    />
  </svg>
)
export const IconCodeSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCode)
export default IconCodeSolid
