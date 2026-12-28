import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAutoSelect = (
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
    <path
      d="M15.268 1.79a.75.75 0 0 0-1.5 0v2.2a.75.75 0 0 0 1.5 0zM9.473 3.452A.75.75 0 0 0 8.43 4.53l1.705 1.65a.75.75 0 1 0 1.043-1.078zm11.073 1.071a.75.75 0 0 0-1.057-1.064l-1.661 1.65a.75.75 0 0 0 1.057 1.064zm-.54 4.217a.75.75 0 0 0 0 1.5h2.212a.75.75 0 0 0 0-1.5zm-1.111 4.08a.75.75 0 0 0-1.078 1.043l1.662 1.716a.75.75 0 0 0 1.078-1.043zm-2.669-4.93a3 3 0 0 0-4.243 0l-1.505 1.505 4.242 4.243 1.506-1.506a3 3 0 0 0 0-4.242M2.967 16.905l6.344-6.343 4.243 4.243-6.344 6.343a3 3 0 1 1-4.243-4.243"
      fill="currentColor"
    />
  </svg>
)
export const IconAutoSelectSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAutoSelect)
export default IconAutoSelectSolid
