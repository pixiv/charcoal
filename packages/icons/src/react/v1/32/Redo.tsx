import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRedo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M20.845 4.27a1 1 0 0 0 0 1.413L23.162 8H14a9 9 0 0 0 0 18h4a1 1 0 1 0 0-2h-4a7 7 0 1 1 0-14h9.14l-2.295 2.295a1 1 0 0 0 1.415 1.414l4.72-4.72-4.72-4.72a1 1 0 0 0-1.415 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconRedo32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRedo)
export default IconRedo32
