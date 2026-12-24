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
      d="M10.5 8.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0m2.5-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M6.75 3A3.75 3.75 0 0 0 3 6.75v7.5A3.75 3.75 0 0 0 6.75 18h7.5A3.75 3.75 0 0 0 18 14.25v-7.5A3.75 3.75 0 0 0 14.25 3zM4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h7.5a2.25 2.25 0 0 1 2.25 2.25v7.5c0 .998-.65 1.845-1.55 2.14l-4.755-4.756a2.75 2.75 0 0 0-3.89 0L4.5 13.439zm.26 8.55a2.25 2.25 0 0 0 1.99 1.2h6.19l-3.806-3.806a1.25 1.25 0 0 0-1.768 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M9.75 21a3.74 3.74 0 0 1-3-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75c.91.684 1.5 1.773 1.5 3v7.5A3.75 3.75 0 0 1 17.25 21z"
      fill="currentColor"
    />
  </svg>
)
export const IconImages: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImages)
export default IconImages
