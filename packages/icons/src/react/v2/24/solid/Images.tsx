import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImages = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.75 3A3.75 3.75 0 0 0 3 6.75v7.5q0 .326.054.636l3.251-3.252a2.75 2.75 0 0 1 3.89 0l5.835 5.836.05.054A3.75 3.75 0 0 0 18 14.25v-7.5A3.75 3.75 0 0 0 14.25 3zM15 8.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m14.435 17.996-5.301-5.301a1.25 1.25 0 0 0-1.768 0L3.67 16.39A3.75 3.75 0 0 0 6.75 18h7.5q.093 0 .185-.005"
      fill="currentColor"
    />
    <path
      d="M9.75 21a3.74 3.74 0 0 1-3-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75c.91.684 1.5 1.773 1.5 3v7.5A3.75 3.75 0 0 1 17.25 21z"
      fill="currentColor"
    />
  </svg>
)
export const IconImagesSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImages)
export default IconImagesSolid
