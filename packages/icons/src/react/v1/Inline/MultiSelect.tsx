import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgMultiSelect = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={10}
    viewBox="0 0 10 10"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M2.368 1.579a.79.79 0 0 0-.789.79v5.263c0 .436.353.789.79.789h5.263a.79.79 0 0 0 .789-.79V5.264a.79.79 0 1 1 1.579 0v2.369A2.37 2.37 0 0 1 7.632 10H2.368A2.37 2.37 0 0 1 0 7.632V2.368A2.37 2.37 0 0 1 2.368 0H5.79a.79.79 0 1 1 0 1.579zm6.611-.032a.79.79 0 0 1 0 1.117L4.474 7.169 2.6 5.295A.79.79 0 1 1 3.716 4.18l.758.757 3.389-3.389a.79.79 0 0 1 1.116 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconMultiSelectInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMultiSelect)
export default IconMultiSelectInline
