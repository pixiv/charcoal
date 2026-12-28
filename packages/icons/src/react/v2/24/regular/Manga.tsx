import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgManga = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M7.75 2A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h8.5A3.75 3.75 0 0 0 20 18.25V5.75A3.75 3.75 0 0 0 16.25 2zM5.5 5.75A2.25 2.25 0 0 1 7.75 3.5h3.188l2.613 9.75H5.5zm9.604 7.5H18.5v-7.5a2.25 2.25 0 0 0-2.25-2.25h-3.759zM5.5 14.75v3.5a2.25 2.25 0 0 0 2.25 2.25h1.5v-5.75zm10.75 5.75h-5.5v-5.75h7.75v3.5a2.25 2.25 0 0 1-2.25 2.25"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconManga: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgManga)
export default IconManga
