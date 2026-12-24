import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShareIos = (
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
      d="M12 2.586 7.293 7.293a1 1 0 0 0 1.414 1.414L11 6.414V13a1 1 0 1 0 2 0V6.414l2.293 2.293a1 1 0 1 0 1.414-1.414z"
      fill="currentColor"
    />
    <path
      d="M6 18v-6H4v6a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-6h-2v6a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1"
      fill="currentColor"
    />
  </svg>
)
export const IconShareIos24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShareIos)
export default IconShareIos24
