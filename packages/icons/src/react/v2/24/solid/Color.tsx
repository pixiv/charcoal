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
      d="M8.876 2.498A10 10 0 0 1 12 2a10 10 0 0 1 3.124.498l-2.022 4.88a4.8 4.8 0 0 0-2.204 0zm-1.386.574A10.04 10.04 0 0 0 3.072 7.49l4.881 2.022a4.8 4.8 0 0 1 1.559-1.559zm-.111 7.826L2.498 8.876A10 10 0 0 0 2 12a10 10 0 0 0 .498 3.124l4.88-2.022a4.76 4.76 0 0 1 0-2.204m.575 3.59-4.88 2.022a10.04 10.04 0 0 0 4.417 4.418l2.022-4.881a4.8 4.8 0 0 1-1.559-1.559m2.945 2.133-2.022 4.881-.083-.027A10 10 0 0 0 12 22c5.523 0 10-4.477 10-10a10 10 0 0 0-.498-3.124l-4.88 2.022a4.76 4.76 0 0 1 0 2.204l4.88 2.022q-.237.72-.574 1.386l-4.881-2.022a4.8 4.8 0 0 1-1.559 1.559l2.022 4.88a10 10 0 0 1-1.386.575l-2.022-4.88a4.76 4.76 0 0 1-2.204 0m5.149-7.11 4.88-2.022.034.066a10.04 10.04 0 0 0-4.451-4.484l-2.022 4.881a4.76 4.76 0 0 1 1.559 1.559"
      fill="currentColor"
    />
    <path
      d="M12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5"
      fill="currentColor"
    />
  </svg>
)
export const IconColorSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgColor)
export default IconColorSolid
