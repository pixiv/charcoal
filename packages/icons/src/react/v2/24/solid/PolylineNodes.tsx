import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPolylinenodes = (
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
      d="M18.552 5.052a2.5 2.5 0 1 1 2.017 2.453l-3.576 5.721a2.5 2.5 0 1 1-4.239.589l-2.545-2.546a2.5 2.5 0 0 1-1.857.183l-3.507 5.61a2.5 2.5 0 1 1-1.322-.716l3.58-5.728a2.5 2.5 0 1 1 4.165-.41l2.468 2.467a2.5 2.5 0 0 1 2.006-.277l3.508-5.614a2.5 2.5 0 0 1-.698-1.732"
      fill="currentColor"
    />
  </svg>
)
export const IconPolylineNodesSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPolylinenodes)
export default IconPolylineNodesSolid
