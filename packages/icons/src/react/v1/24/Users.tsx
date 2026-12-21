import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUsers = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M7.507 10.5a3.75 3.75 0 1 0-.014 0C4.459 10.504 2 12.883 2 15.818 2 16.471 2.53 17 3.182 17h7.451a5.6 5.6 0 0 1 2.21-2.445c-.585-2.325-2.751-4.052-5.336-4.055m8.993 4a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5m0 0c-3.038 0-5.5 2.381-5.5 5.318V20a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-.182c0-2.937-2.462-5.318-5.5-5.318"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconUsers24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUsers)
export default IconUsers24
