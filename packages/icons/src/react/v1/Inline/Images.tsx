import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImages = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={10}
    viewBox="0 0 9 10"
    width={9}
    ref={ref}
    {...props}
  >
    <path
      d="M0 2a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1z"
      fill="currentColor"
    />
    <path
      d="M3 10a1 1 0 0 1-1-1h4a2 2 0 0 0 2-2V3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1z"
      fill="currentColor"
    />
  </svg>
)
export const IconImagesInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImages)
export default IconImagesInline
