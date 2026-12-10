import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgColor = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2.498 8.876A10 10 0 0 0 2 12a10 10 0 0 0 1.072 4.51 10.04 10.04 0 0 0 5.72 4.965A10 10 0 0 0 12 22c5.523 0 10-4.477 10-10a10 10 0 0 0-1.04-4.444 10.04 10.04 0 0 0-5.836-5.058A10 10 0 0 0 12 2a10 10 0 0 0-4.51 1.072 10.04 10.04 0 0 0-4.992 5.804m1.39.576A8.5 8.5 0 0 0 3.5 12c0 .888.136 1.744.389 2.548l3.49-1.446a4.76 4.76 0 0 1 0-2.204zm.575-1.386 3.49 1.446a4.8 4.8 0 0 1 1.559-1.559l-1.446-3.49a8.54 8.54 0 0 0-3.603 3.603M9.452 3.89l1.446 3.49a4.76 4.76 0 0 1 2.204 0l1.446-3.49A8.5 8.5 0 0 0 12 3.5c-.888 0-1.744.136-2.548.389m6.482.574-1.446 3.49a4.76 4.76 0 0 1 1.559 1.559l3.49-1.446a8.54 8.54 0 0 0-3.603-3.603m4.178 4.989-3.49 1.446a4.76 4.76 0 0 1 0 2.204l3.49 1.446c.252-.804.388-1.66.388-2.548s-.136-1.744-.389-2.548m-.575 6.482-3.49-1.446a4.8 4.8 0 0 1-1.559 1.559l1.446 3.49a8.54 8.54 0 0 0 3.603-3.603m-4.989 4.178-1.446-3.49a4.76 4.76 0 0 1-2.204 0l-1.446 3.49c.804.252 1.66.388 2.548.388s1.744-.136 2.548-.389m-6.482-.575 1.446-3.49a4.8 4.8 0 0 1-1.559-1.559l-3.49 1.446a8.54 8.54 0 0 0 3.603 3.603M12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconColor: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgColor)
export default IconColor
