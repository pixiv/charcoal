import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgList = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={8}
    viewBox="0 0 10 8"
    width={10}
    ref={ref}
    {...props}
  >
    <path
      d="M0 1a1 1 0 0 1 1-1h8a1 1 0 0 1 0 2H1a1 1 0 0 1-1-1m0 3a1 1 0 0 1 1-1h8a1 1 0 0 1 0 2H1a1 1 0 0 1-1-1m1 2a1 1 0 0 0 0 2h5a1 1 0 0 0 0-2z"
      fill="currentColor"
    />
  </svg>
)
export const IconListInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgList)
export default IconListInline
