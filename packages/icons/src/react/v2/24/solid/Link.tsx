import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLink = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M20.292 3.782a5.22 5.22 0 0 0-7.385 0l-2.8 2.801a1 1 0 0 0 1.414 1.415l2.8-2.801a3.222 3.222 0 1 1 4.557 4.556l-2.322 2.322a3.69 3.69 0 0 1-5.22 0 1 1 0 0 0-1.414 1.414 5.69 5.69 0 0 0 8.048 0l2.322-2.322a5.22 5.22 0 0 0 0-7.385"
      fill="currentColor"
    />
    <path
      d="M3.785 20.29a5.22 5.22 0 0 0 7.385 0l2.801-2.802a1 1 0 0 0-1.414-1.414l-2.801 2.801a3.222 3.222 0 0 1-4.557-4.556l2.322-2.322a3.69 3.69 0 0 1 5.22 0 1 1 0 1 0 1.415-1.415 5.69 5.69 0 0 0-8.049 0l-2.322 2.322a5.22 5.22 0 0 0 0 7.385"
      fill="currentColor"
    />
  </svg>
)
export const IconLinkSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLink)
export default IconLinkSolid
