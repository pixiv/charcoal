import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlignvertical = (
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
      d="M2 12a.75.75 0 0 1 .75-.75h2.5v-5.5C5.25 4.784 6.034 4 7 4h2c.966 0 1.75.784 1.75 1.75v5.5h2.5V8c0-.966.784-1.75 1.75-1.75h2c.966 0 1.75.784 1.75 1.75v3.25h2.5a.75.75 0 0 1 0 1.5h-2.5V16A1.75 1.75 0 0 1 17 17.75h-2A1.75 1.75 0 0 1 13.25 16v-3.25h-2.5v5.5A1.75 1.75 0 0 1 9 20H7a1.75 1.75 0 0 1-1.75-1.75v-5.5h-2.5A.75.75 0 0 1 2 12m4.75 6.25c0 .138.112.25.25.25h2a.25.25 0 0 0 .25-.25V5.75A.25.25 0 0 0 9 5.5H7a.25.25 0 0 0-.25.25zm8-2.25c0 .138.112.25.25.25h2a.25.25 0 0 0 .25-.25V8a.25.25 0 0 0-.25-.25h-2a.25.25 0 0 0-.25.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAlignVertical: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlignvertical)
export default IconAlignVertical
