import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgMessage = (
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
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zM3.5 8.45A2.95 2.95 0 0 1 6.45 5.5h11.1a2.95 2.95 0 0 1 2.95 2.95v.961l-7.494 3.747a2.25 2.25 0 0 1-2.012 0L3.5 9.411zm0 2.639v4.461a2.95 2.95 0 0 0 2.95 2.95h11.1a2.95 2.95 0 0 0 2.95-2.95v-4.462L13.677 14.5a3.75 3.75 0 0 1-3.354 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconMessage: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgMessage)
export default IconMessage
