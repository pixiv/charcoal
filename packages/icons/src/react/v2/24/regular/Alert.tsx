import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlert = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11.924 7a.75.75 0 0 0-.75-.75 4.095 4.095 0 0 0-4.094 4.094.75.75 0 0 0 1.5 0 2.595 2.595 0 0 1 2.594-2.595.75.75 0 0 0 .75-.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M4.254 16.326v-5.575a7.746 7.746 0 1 1 15.492 0v5.572A1.75 1.75 0 0 1 20.996 18v1.241a1.75 1.75 0 0 1-1.75 1.75H4.766a1.75 1.75 0 0 1-1.75-1.75V18a1.75 1.75 0 0 1 1.238-1.674M12 4.505a6.246 6.246 0 0 1 6.246 6.246v5.499H5.754v-5.5A6.246 6.246 0 0 1 12 4.506m7.246 13.245a.25.25 0 0 1 .25.25v1.241a.25.25 0 0 1-.25.25H4.766a.25.25 0 0 1-.25-.25V18a.25.25 0 0 1 .25-.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAlert: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlert)
export default IconAlert
