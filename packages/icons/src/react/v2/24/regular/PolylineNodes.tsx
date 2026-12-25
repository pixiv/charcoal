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
      d="M21.052 2.552a2.5 2.5 0 0 0-1.802 4.232l-3.508 5.614a2.5 2.5 0 0 0-2.006.277l-2.467-2.467a2.5 2.5 0 1 0-4.165.41l-3.58 5.729a2.5 2.5 0 1 0 1.322.716l3.506-5.61a2.5 2.5 0 0 0 1.857-.184l2.545 2.546a2.5 2.5 0 1 0 4.239-.589l3.576-5.721q.235.046.483.047a2.5 2.5 0 0 0 0-5m-1 2.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0m-11 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2m6 5.75a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-12.002 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPolylineNodes: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPolylinenodes)
export default IconPolylineNodes
