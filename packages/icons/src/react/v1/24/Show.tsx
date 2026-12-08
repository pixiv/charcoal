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
    <path d="M14.5 12a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M1 12c3.143-5.333 6.81-8 11-8s7.857 2.667 11 8c-3.143 5.333-6.81 8-11 8s-7.857-2.667-11-8zm11 4.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShow24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShow)
export default IconShow24
