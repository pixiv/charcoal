import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLogout = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0V5H7.236l2.211 1.106A1 1 0 0 1 10 7v10h4v-2a1 1 0 0 1 2 0v3a1 1 0 0 1-1 1h-5v2a1 1 0 0 1-1.447.894l-6-3A1 1 0 0 1 2 18zm2 1.618v11.764l4 2V7.618zm13.293 1.675a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L18.586 12H13a1 1 0 1 1 0-2h5.586l-1.293-1.293a1 1 0 0 1 0-1.414"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLogout24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLogout)
export default IconLogout24
