import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShow = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M1 12q4.715-8 11-8t11 8q-4.715 8-11 8T1 12m11 4.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShow24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShow)
export default IconShow24
