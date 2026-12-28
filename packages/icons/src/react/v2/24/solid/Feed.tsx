import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFeed = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M4.876 2.906a1.97 1.97 0 0 0-1.97 1.97v3.748a1.97 1.97 0 0 0 1.97 1.97h3.748a1.97 1.97 0 0 0 1.97-1.97V4.875a1.97 1.97 0 0 0-1.97-1.97zM13 4.5A.75.75 0 0 0 13 6h7a.75.75 0 0 0 0-1.5zM13 15a.75.75 0 0 0 0 1.5h7a.75.75 0 0 0 0-1.5zm-.75-6.75A.75.75 0 0 1 13 7.5h3.5a.75.75 0 0 1 0 1.5H13a.75.75 0 0 1-.75-.75M13 18a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5zM3 15.376c0-1.036.84-1.876 1.876-1.876h3.749c1.035 0 1.875.84 1.875 1.876v3.749C10.5 20.16 9.66 21 8.625 21h-3.75A1.876 1.876 0 0 1 3 19.125z"
      fill="currentColor"
    />
  </svg>
)
export const IconFeedSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFeed)
export default IconFeedSolid
