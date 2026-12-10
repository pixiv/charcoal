import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgChangeCharacter = (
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
      d="M12 5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3zm4 1.375a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0M19.125 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25m-4.773 1.097a.75.75 0 0 1 1.06-.002A2.24 2.24 0 0 0 17 9.25c.62 0 1.18-.25 1.587-.655a.75.75 0 0 1 1.058 1.063A3.74 3.74 0 0 1 17 10.75a3.74 3.74 0 0 1-2.645-1.092.75.75 0 0 1-.003-1.06M2 15a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zm4 1.375a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0M9.125 17.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25m-4.773 1.097a.75.75 0 0 1 1.06-.002A2.24 2.24 0 0 0 7 19.25c.62 0 1.18-.25 1.587-.655a.75.75 0 0 1 1.058 1.063A3.74 3.74 0 0 1 7 20.75a3.74 3.74 0 0 1-2.645-1.092.75.75 0 0 1-.003-1.06"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M5 4a1 1 0 0 1 1-1h3a1 1 0 0 1 0 2H7v2h.5a1 1 0 0 1 .707 1.707l-1.5 1.5a1 1 0 0 1-1.414 0l-1.5-1.5A1 1 0 0 1 4.5 7H5zm13 17a1 1 0 0 0 1-1v-3h.5a1 1 0 0 0 .707-1.707l-1.5-1.5a1 1 0 0 0-1.414 0l-1.5 1.5A1 1 0 0 0 16.5 17h.5v2h-2a1 1 0 1 0 0 2z"
      fill="currentColor"
    />
  </svg>
)
export const IconChangeCharacter24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChangeCharacter)
export default IconChangeCharacter24
