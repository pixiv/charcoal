import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLikeOn = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 9.023A6.023 6.023 0 0 1 8.023 3c1.486 0 2.88.68 3.977 1.677C13.096 3.68 14.49 3 15.977 3A6.023 6.023 0 0 1 22 9.023c0 4.908-3.22 8.893-8.807 12.018a2.44 2.44 0 0 1-2.386 0C5.22 17.916 2 13.931 2 9.023"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLikeOn24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLikeOn)
export default IconLikeOn24
