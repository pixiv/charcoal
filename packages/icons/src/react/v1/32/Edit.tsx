import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgEdit = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="m7.26 23.537 1.12-5.6 7.955-7.955 5.657 5.657 1.768-1.768-5.657-5.657 2.121-2.121a2 2 0 0 1 2.828 0l2.829 2.828a2 2 0 0 1 0 2.829L14.037 23.594l-5.6 1.12a1 1 0 0 1-1.177-1.177"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconEdit32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEdit)
export default IconEdit32
