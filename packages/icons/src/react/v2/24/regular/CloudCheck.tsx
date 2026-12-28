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
      d="M11.994 6.444a5.4 5.4 0 0 0-5.32 4.48.75.75 0 0 1-.622.614 3.028 3.028 0 0 0 .558 6.015l.084.003h4.82a6.6 6.6 0 0 0 .071 1.5H6.63q-.027 0-.053-.002h-.045A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.42 5.42 0 0 1 3.956 4.414 6.5 6.5 0 0 0-1.883-.995 3.92 3.92 0 0 0-2.715-2.028.75.75 0 0 1-.526-.397 5.4 5.4 0 0 0-4.818-2.962"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m2.604-6.7a.5.5 0 0 1 0 .707l-3.247 3.246a.5.5 0 0 1-.707 0l-1.304-1.303a.5.5 0 1 1 .707-.707l.95.95 2.893-2.893a.5.5 0 0 1 .707 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCloudCheck: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloudcheck)
export default IconCloudCheck
