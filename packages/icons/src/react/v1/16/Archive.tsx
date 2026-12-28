import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArchive = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      d="M2 4a1 1 0 0 1 1-1h10a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M4 6a1 1 0 0 0-1 1v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7a1 1 0 0 0-1-1zm2.5 1a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArchive16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArchive)
export default IconArchive16
