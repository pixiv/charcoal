import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPerson = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0"
      fill="currentColor"
    />
    <path
      d="M5 18.857A6.857 6.857 0 0 1 11.857 12h.286A6.857 6.857 0 0 1 19 18.857c0 .631-.512 1.143-1.143 1.143H6.143A1.143 1.143 0 0 1 5 18.857"
      fill="currentColor"
    />
  </svg>
)
export const IconPerson24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPerson)
export default IconPerson24
