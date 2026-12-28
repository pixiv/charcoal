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
      d="M12 2.061c-7.037 0-11.016 8.072-6.731 13.654l3.68 4.793C11 23 13 23 15.051 20.508l3.68-4.793C23.015 10.133 19.036 2.06 12 2.06m0 11.483a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLocationSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLocation)
export default IconLocationSolid
