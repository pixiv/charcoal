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
      d="M20 6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3zm-3-1a1 1 0 0 1 1 1v5h-4V5zm-4 0H7a1 1 0 0 0-1 1v5h7zm-7 7v6a1 1 0 0 0 1 1h2v-7zm11 7h-7v-7h8v6a1 1 0 0 1-1 1"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconManga24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgManga)
export default IconManga24
