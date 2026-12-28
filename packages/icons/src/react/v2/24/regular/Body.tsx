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
      d="M8.7 5.5a3.3 3.3 0 1 1 6.6 0 3.3 3.3 0 0 1-6.6 0M12 3.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4m-8.8 6.7a.8.8 0 0 1 .8-.8h16a.8.8 0 0 1 0 1.6h-4.7v5.813l2.406 4.511a.8.8 0 1 1-1.412.753l-2.44-4.577h-3.707l-2.441 4.577a.8.8 0 0 1-1.412-.753L8.7 17.113V11.3H4a.8.8 0 0 1-.8-.8m7.1 5.7v-4.9h3.4v4.9z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBody: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBody)
export default IconBody
