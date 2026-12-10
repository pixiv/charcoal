import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgStar = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11.986 18.275l-6.171 2.72.679-6.71L2 9.255l6.592-1.427L11.986 2l3.395 5.828 6.591 1.427-4.493 5.03.68 6.71-6.173-2.72z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconStar24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgStar)
export default IconStar24
