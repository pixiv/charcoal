import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRollVertical = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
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
      d="m21.414 9-3.707 3.707a1 1 0 1 1-1.414-1.414L17.586 10H16a6 6 0 0 0-5.28 8.854 1 1 0 1 1-1.758.953A8 8 0 0 1 16 8h1.586l-1.293-1.293a1 1 0 0 1 1.414-1.414zm-7 13H16a6 6 0 0 0 5.28-8.854 1 1 0 0 1 1.758-.953A8 8 0 0 1 16 24h-1.586l1.293 1.293a1 1 0 1 1-1.414 1.414L10.586 23l3.707-3.707a1 1 0 1 1 1.414 1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconRollVertical32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRollVertical)
export default IconRollVertical32
