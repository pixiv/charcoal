import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCompass = (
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
    <path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m11.981-4.423c1.489-.42 2.862.953 2.442 2.442l-1.109 3.928a1.98 1.98 0 0 1-1.367 1.367l-3.928 1.11c-1.489.42-2.862-.954-2.442-2.443l1.109-3.928a1.98 1.98 0 0 1 1.367-1.367z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCompassSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCompass)
export default IconCompassSolid
