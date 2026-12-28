import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgVideo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M15.695 13.775c1.367-.789 1.367-2.761 0-3.55L11.69 7.912c-1.367-.789-3.075.198-3.075 1.776v4.624c0 1.578 1.708 2.565 3.075 1.776zm-.75-2.251a.55.55 0 0 1 0 .952L10.94 14.79a.55.55 0 0 1-.825-.477V9.688a.55.55 0 0 1 .825-.477z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zM3.5 8.45A2.95 2.95 0 0 1 6.45 5.5h11.1a2.95 2.95 0 0 1 2.95 2.95v7.1a2.95 2.95 0 0 1-2.95 2.95H6.45a2.95 2.95 0 0 1-2.95-2.95z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconVideo: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgVideo)
export default IconVideo
