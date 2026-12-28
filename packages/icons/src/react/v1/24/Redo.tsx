import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRedo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M15.293 3.293a1 1 0 0 0 0 1.414L16.586 6H11a7 7 0 0 0 0 14h2a1 1 0 1 0 0-2h-2a5 5 0 0 1 0-10h5.586l-1.293 1.293a1 1 0 0 0 1.414 1.414L20.414 7l-3.707-3.707a1 1 0 0 0-1.414 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconRedo24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRedo)
export default IconRedo24
