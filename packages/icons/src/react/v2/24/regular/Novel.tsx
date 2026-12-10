import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgNovel = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M8 7.25a.75.75 0 0 0 0 1.5h8a.75.75 0 0 0 0-1.5zM7.25 12a.75.75 0 0 1 .75-.75h8a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1-.75-.75M8 15.25a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M7.75 2A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h8.5A3.75 3.75 0 0 0 20 18.25V5.75A3.75 3.75 0 0 0 16.25 2zM5.5 5.75A2.25 2.25 0 0 1 7.75 3.5h8.5a2.25 2.25 0 0 1 2.25 2.25v12.5a2.25 2.25 0 0 1-2.25 2.25h-8.5a2.25 2.25 0 0 1-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconNovel: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgNovel)
export default IconNovel
