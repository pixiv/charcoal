import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLocation = (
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
      clipRule="evenodd"
      d="M12 6.294a4 4 0 1 0 0 8 4 4 0 0 0 0-8m-2.5 4a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M12 2.061c-7.037 0-11.016 8.072-6.731 13.654l3.68 4.793a3.847 3.847 0 0 0 6.103 0l3.68-4.793C23.015 10.133 19.036 2.06 12 2.06M6.458 14.8C2.931 10.206 6.207 3.561 12 3.561s9.07 6.645 5.541 11.24l-3.68 4.794a2.347 2.347 0 0 1-3.723 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLocation: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLocation)
export default IconLocation
