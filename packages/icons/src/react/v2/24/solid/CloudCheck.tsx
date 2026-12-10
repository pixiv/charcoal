import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCloudcheck = (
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
      d="m6.629 19.056-.054-.002h-.044A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.42 5.42 0 0 1 3.956 4.414 6.5 6.5 0 0 0-10.35 6.23z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m2.604-6.7a.5.5 0 0 1 0 .707l-3.247 3.246a.5.5 0 0 1-.707 0l-1.303-1.303a.5.5 0 1 1 .707-.707l.95.95 2.892-2.893a.5.5 0 0 1 .708 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCloudCheckSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloudcheck)
export default IconCloudCheckSolid
