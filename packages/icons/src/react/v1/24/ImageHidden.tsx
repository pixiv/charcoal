import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImageHidden = (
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
    <path d="m6.106 2.447 10 20 1.788-.894-10-20z" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M21 17a3 3 0 0 1-2.768 2.991L17.236 18H18a1 1 0 0 0 1-1v-4.5l-3.611 1.806L10.236 4H18a3 3 0 0 1 3 3zm-3-8a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m5 13.5 4.411-2.206L5.768 4.01A3 3 0 0 0 3 7v10a3 3 0 0 0 3 3h7.764l-1-2H6a1 1 0 0 1-1-1z"
      fill="currentColor"
    />
  </svg>
)
export const IconImageHidden24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageHidden)
export default IconImageHidden24
