import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgClick = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11.035 2.74c.544 0 .985.442.985.986v1.972a.986.986 0 0 1-1.971 0V3.726c0-.544.441-.986.986-.986M6.563 5.17A.986.986 0 0 0 5.17 6.564l1.394 1.394a.986.986 0 1 0 1.394-1.394zm13.04 11.38-2.238-2.239.912-.911a1 1 0 0 0-.482-1.682l-7.033-1.63a.5.5 0 0 0-.6.598l1.594 7.064a1 1 0 0 0 1.683.488l.95-.95 2.237 2.238a1 1 0 0 0 1.415 0l1.562-1.562a1 1 0 0 0 0-1.415m-15.878-6.5a.986.986 0 1 0 0 1.97h1.972a.986.986 0 1 0 0-1.97z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconClick24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgClick)
export default IconClick24
