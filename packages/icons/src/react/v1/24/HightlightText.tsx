import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHightlightText = (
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
      d="M4 16a1 1 0 0 1 1 1v2h2a1 1 0 1 1 0 2H3v-4a1 1 0 0 1 1-1m16 0a1 1 0 0 1 1 1v4h-4a1 1 0 1 1 0-2h2v-2a1 1 0 0 1 1-1"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 6a1 1 0 0 1 .914.594l4 9 .036.096a1 1 0 0 1-1.817.807l-.047-.09L14.016 14H9.984l-1.069 2.406a1 1 0 0 1-1.828-.812l4-9 .07-.13A1 1 0 0 1 12 6m-1.128 6h2.256L12 9.462z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M7 3a1 1 0 0 1 0 2H5v2a1 1 0 0 1-2 0V3zm14 4a1 1 0 1 1-2 0V5h-2a1 1 0 1 1 0-2h4z"
      fill="currentColor"
    />
  </svg>
)
export const IconHightlightText24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHightlightText)
export default IconHightlightText24
