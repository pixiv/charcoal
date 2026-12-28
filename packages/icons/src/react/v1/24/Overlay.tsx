import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgOverlay = (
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
      d="m12.009 2.008-.747.817-.113.123a370 370 0 0 0-1.247 1.375c-.702.779-1.508 1.68-1.805 2.052A5 5 0 0 0 7.1 8.5H5.827a2 2 0 0 0-1.964 1.626l-1.62 8.5A2 2 0 0 0 4.209 21h15.583a2 2 0 0 0 1.965-2.374l-1.619-8.5A2 2 0 0 0 18.172 8.5H16.9a5 5 0 0 0-.997-2.125l-.017-.021zm4.89 8.492a5.002 5.002 0 0 1-9.8 0H5.828L4.208 19h15.583l-1.619-8.5zm-5.512-4.837.605-.67 2.366 2.652a3 3 0 1 1-4.7-.02c.251-.313 1.007-1.162 1.729-1.962"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconOverlay24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOverlay)
export default IconOverlay24
