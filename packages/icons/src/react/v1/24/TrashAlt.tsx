import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTrashAlt = (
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
    <path d="M9 3h6v1h4a1 1 0 1 1 0 2H5a1 1 0 0 1 0-2h4z" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M18 7H6v11a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3zm-7.42 4.17a.996.996 0 1 0-1.41 1.41L10.59 14l-1.42 1.42a.996.996 0 1 0 1.41 1.41L12 15.41l1.42 1.42a.996.996 0 1 0 1.41-1.41L13.41 14l1.42-1.42a.996.996 0 1 0-1.41-1.41L12 12.59z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTrashAlt24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTrashAlt)
export default IconTrashAlt24
