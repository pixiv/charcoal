import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHue = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M7.808 6.394 9.695 8.28A4.4 4.4 0 0 1 11 7.74V5.07a6.96 6.96 0 0 0-3.192 1.324M13 5.07v2.67c.468.11.908.294 1.305.54l1.887-1.886A6.96 6.96 0 0 0 13 5.07m4.607 2.737-1.888 1.887c.247.397.431.837.541 1.305h2.67a6.96 6.96 0 0 0-1.323-3.192M18.929 13H16.26c-.11.468-.295.908-.54 1.305l1.886 1.887A6.96 6.96 0 0 0 18.93 13m-2.737 4.607-1.887-1.888A4.4 4.4 0 0 1 13 16.26v2.67a6.96 6.96 0 0 0 3.192-1.323M11 18.929V16.26a4.4 4.4 0 0 1-1.305-.54l-1.887 1.886A6.96 6.96 0 0 0 11 18.93m-4.606-2.737 1.887-1.887A4.4 4.4 0 0 1 7.74 13H5.07a6.96 6.96 0 0 0 1.324 3.192M5.07 11h2.67a4.4 4.4 0 0 1 .54-1.305L6.395 7.808A6.96 6.96 0 0 0 5.07 11m.565-5.364A8.98 8.98 0 0 1 12 3a8.98 8.98 0 0 1 6.364 2.636A8.98 8.98 0 0 1 21 12a8.98 8.98 0 0 1-2.636 6.364A8.98 8.98 0 0 1 12 21a8.98 8.98 0 0 1-6.364-2.636A8.98 8.98 0 0 1 3 12a8.98 8.98 0 0 1 2.636-6.364M12 9.625c-.656 0-1.248.265-1.68.696A2.37 2.37 0 0 0 9.626 12c0 .656.265 1.249.696 1.68s1.023.695 1.679.695 1.249-.265 1.68-.696.695-1.023.695-1.679-.265-1.248-.696-1.68A2.37 2.37 0 0 0 12 9.626"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconHue24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHue)
export default IconHue24
