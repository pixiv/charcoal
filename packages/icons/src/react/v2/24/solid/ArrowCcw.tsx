import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowccw = (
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
      d="M12.445 5.217a6.76 6.76 0 0 0-4.797 1.988A31 31 0 0 0 6.136 8.86h2.083a1.25 1.25 0 0 1 0 2.5H3.494c-.69 0-1.25-.56-1.25-1.25V5.385a1.25 1.25 0 0 1 2.5 0v1.268a29 29 0 0 1 1.135-1.215 9.283 9.283 0 1 1 6.566 15.845c-4.233 0-7.802-2.834-8.92-6.705a1.25 1.25 0 1 1 2.402-.693 6.783 6.783 0 1 0 6.518-8.668"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowCcwSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowccw)
export default IconArrowCcwSolid
