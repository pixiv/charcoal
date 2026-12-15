import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPaste = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11.505 1c-.781 0-1.468.397-1.872 1h-.63c-.8 0-1.476.537-1.684 1.272A3.75 3.75 0 0 0 4 6.997V18.25A3.75 3.75 0 0 0 7.75 22h1.536A4.73 4.73 0 0 1 8 18.75v-5A4.75 4.75 0 0 1 12.75 9h5a4.7 4.7 0 0 1 1.75.333V6.997c0-1.738-1.183-3.2-2.788-3.625A1.75 1.75 0 0 0 15.003 2h-.63c-.403-.603-1.09-1-1.871-1zm-.709 2a.75.75 0 0 1 .709-.5h.997a.75.75 0 0 1 .708.5c.107.3.39.5.707.5h1.086a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-6a.25.25 0 0 1-.25-.25v-1.5a.25.25 0 0 1 .25-.25h1.086c.318 0 .6-.2.707-.5"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M9.5 13.75a3.25 3.25 0 0 1 3.25-3.25h5A3.25 3.25 0 0 1 21 13.75v5A3.25 3.25 0 0 1 17.75 22h-5a3.25 3.25 0 0 1-3.25-3.25zM12.75 12A1.75 1.75 0 0 0 11 13.75v5c0 .966.784 1.75 1.75 1.75h5a1.75 1.75 0 0 0 1.75-1.75v-5A1.75 1.75 0 0 0 17.75 12z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPasteSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPaste)
export default IconPasteSolid
