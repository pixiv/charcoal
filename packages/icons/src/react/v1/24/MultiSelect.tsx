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
    height={24}
    viewBox="0 0 24 24"
    width={24}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M7 3a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-5a1 1 0 1 0-2 0v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h7a1 1 0 1 0 0-2zm.293 7.293a1 1 0 0 1 1.414 0L11 12.586l7.293-7.293a1 1 0 1 1 1.414 1.414L11 15.414l-3.707-3.707a1 1 0 0 1 0-1.414"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconMultiSelect24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMultiSelect)
export default IconMultiSelect24
