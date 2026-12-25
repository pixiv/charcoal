import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSend = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3 13.5h5a1.5 1.5 0 0 0 0-3H3V3.695a1 1 0 0 1 1.466-.885l15.853 8.343a1 1 0 0 1 0 1.77L4.466 21.267A1 1 0 0 1 3 20.382z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSend24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSend)
export default IconSend24
