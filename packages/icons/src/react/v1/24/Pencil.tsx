import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPencil = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="m4.674 18.123.767-3.833 7.248-7.247 4.242 4.242 1.414-1.414-4.242-4.243 1.414-1.414a2 2 0 0 1 2.828 0l1.415 1.414a2 2 0 0 1 0 2.829L9.683 18.533l-3.832.766a1 1 0 0 1-1.177-1.176"
      fill="currentColor"
    />
  </svg>
)
export const IconPencil24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPencil)
export default IconPencil24
