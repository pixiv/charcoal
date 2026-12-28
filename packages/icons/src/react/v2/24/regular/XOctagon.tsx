import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgXoctagon = (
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
      d="M15.949 8.051a.75.75 0 0 1 0 1.06L13.06 12l2.888 2.888a.75.75 0 0 1-1.06 1.06L12 13.062 9.112 15.95a.75.75 0 1 1-1.06-1.06L10.938 12 8.051 9.112a.75.75 0 0 1 1.06-1.06L12 10.938l2.888-2.888a.75.75 0 0 1 1.06 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M8.683 2.25c-.465 0-.91.185-1.239.514l-4.682 4.69A1.75 1.75 0 0 0 2.25 8.69v6.627c0 .465.185.911.514 1.24l4.696 4.682c.328.327.773.511 1.236.511h6.633a1.75 1.75 0 0 0 1.24-.516l4.672-4.695a1.75 1.75 0 0 0 .509-1.234V8.677c0-.465-.185-.911-.514-1.24l-4.69-4.676a1.75 1.75 0 0 0-1.236-.511zm-.177 1.573a.25.25 0 0 1 .176-.073h6.628a.25.25 0 0 1 .177.073l4.69 4.677a.25.25 0 0 1 .073.177v6.628a.25.25 0 0 1-.073.176l-4.671 4.695a.25.25 0 0 1-.177.074H8.696a.25.25 0 0 1-.177-.073l-4.696-4.683a.25.25 0 0 1-.073-.177V8.69a.25.25 0 0 1 .073-.177z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconXOctagon: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgXoctagon)
export default IconXOctagon
