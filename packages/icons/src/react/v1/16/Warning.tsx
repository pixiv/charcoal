import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgWarning = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M2.47 14h11.06c1.131 0 1.836-1.277 1.27-2.293L9.27 1.762a1.44 1.44 0 0 0-2.54 0L1.2 11.707C.633 12.723 1.338 14 2.47 14M8 4a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0V5a1 1 0 0 0-1-1m0 6a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 8 10"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconWarning16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgWarning)
export default IconWarning16
