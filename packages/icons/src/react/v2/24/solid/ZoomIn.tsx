import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgZoomIn = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M10.75 7c.69 0 1.25.56 1.25 1.25V9.5h1.25a1.25 1.25 0 1 1 0 2.5H12v1.25a1.25 1.25 0 1 1-2.5 0V12H8.25a1.25 1.25 0 1 1 0-2.5H9.5V8.25c0-.69.56-1.25 1.25-1.25"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M2.491 10.808a8.316 8.316 0 1 1 15.015 4.93l3.136 3.137a1.25 1.25 0 1 1-1.768 1.767l-3.136-3.136a8.316 8.316 0 0 1-13.246-6.698m8.317-5.817a5.816 5.816 0 1 0 0 11.633 5.816 5.816 0 0 0 0-11.633"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconZoomInSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgZoomIn)
export default IconZoomInSolid
