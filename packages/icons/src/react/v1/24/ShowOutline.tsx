import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShowOutline = (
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
      d="M3.35 12c2.782 4.292 5.694 6 8.65 6s5.868-1.708 8.65-6C17.868 7.708 14.956 6 12 6s-5.868 1.708-8.65 6M23 12q-4.715 8-11 8T1 12q4.715-8 11-8t11 8"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShowOutline24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShowOutline)
export default IconShowOutline24
