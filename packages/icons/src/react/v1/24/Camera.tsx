import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCamera = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M8.5 13.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M9.295 3.557A2 2 0 0 1 10.68 3h2.742a2 2 0 0 1 1.414.586L17.25 6H20a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.75zM12 8a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCamera24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCamera)
export default IconCamera24
