import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgEmphasisMark = (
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
      d="M12 6a1 1 0 0 1 .934.64l5 13a1 1 0 0 1-1.867.72L14.775 17H9.226l-1.292 3.36a1 1 0 0 1-1.867-.72l5-13 .066-.137A1 1 0 0 1 12.001 6m-2.004 9h4.01L12 9.786z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path d="M12 1a2 2 0 1 1 0 4 2 2 0 0 1 0-4" fill="currentColor" />
  </svg>
)
export const IconEmphasisMark24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEmphasisMark)
export default IconEmphasisMark24
