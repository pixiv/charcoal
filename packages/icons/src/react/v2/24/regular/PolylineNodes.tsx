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
      clipRule="evenodd"
      d="M21.052 2.552a2.5 2.5 0 00-1.802 4.232l-3.508 5.614a2.499 2.499 0 00-2.006.277l-2.467-2.467a2.5 2.5 0 10-4.165.41l-3.58 5.729a2.5 2.5 0 101.322.716l3.506-5.61a2.503 2.503 0 001.857-.184l2.545 2.546a2.5 2.5 0 104.239-.589l3.576-5.721a2.5 2.5 0 10.484-4.953zm-1 2.5a1 1 0 112 0 1 1 0 01-2 0zm-11 3a1 1 0 100 2 1 1 0 000-2zm6 5.75a1 1 0 100 2 1 1 0 000-2zm-12.002 4a1 1 0 100 2 1 1 0 000-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPolylineNodes: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPolylinenodes)
export default IconPolylineNodes
