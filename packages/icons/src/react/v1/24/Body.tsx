import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBody = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-7 2a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2h-3v4.807l1.928 4.822a1 1 0 0 1-1.857.742L13.324 17h-2.646l-1.749 4.371a1 1 0 1 1-1.856-.742L9 15.807V11H6a1 1 0 0 1-1-1m6 1v4h2v-4z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBody24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBody)
export default IconBody24
