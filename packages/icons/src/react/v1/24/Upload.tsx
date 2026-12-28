import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUpload = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 13.625a4.5 4.5 0 0 0 4.5 4.5H18a4 4 0 0 0 1.863-7.54A7 7 0 0 0 6.125 9.14 4.5 4.5 0 0 0 2 13.625m10-3.414 4.082 4.082a1 1 0 0 1-1.414 1.414L13 14.04v6.46a1 1 0 1 1-2 0v-6.46l-1.668 1.667a1 1 0 0 1-1.414-1.414z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconUpload24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUpload)
export default IconUpload24
