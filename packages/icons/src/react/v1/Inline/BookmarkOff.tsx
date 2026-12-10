import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBookmarkOff = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={14}
    viewBox="0 0 10 14"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="m5 11 5 2.5V3a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v10.5zm-4 .882 4-2 4 2V3a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="m1 11.882 4-2 4 2V3a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1z"
      fill="#fff"
      fillRule="evenodd"
    />
    <path
      d="M9 11.882V3a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v8.882l4-2z"
      fill="#fff"
    />
  </svg>
)
export const IconBookmarkOffInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBookmarkOff)
export default IconBookmarkOffInline
