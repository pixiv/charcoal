import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAnnounce = (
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
      d="M15.316 2.9 8.887 5.632l-3.43.355A2.75 2.75 0 0 0 2.992 8.72v3.682c0 .808.35 1.542.914 2.048l2.366 5.572A2.75 2.75 0 0 0 9.85 21.49l.057-.024a2.75 2.75 0 0 0 1.479-3.63l-.692-1.607 4.643 1.9a1.75 1.75 0 0 0 2.413-1.62v-1.835a3.751 3.751 0 0 0 0-7.35V4.511a1.75 1.75 0 0 0-2.434-1.61M19.25 11a2.25 2.25 0 0 1-1.5 2.122V8.878A2.25 2.25 0 0 1 19.25 11"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAnnounceSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAnnounce)
export default IconAnnounceSolid
