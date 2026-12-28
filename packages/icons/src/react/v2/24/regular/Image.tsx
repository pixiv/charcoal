import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImage = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.188 6.604a2.425 2.425 0 1 0 0 4.85 2.425 2.425 0 0 0 0-4.85m-.924 2.425a.925.925 0 1 1 1.849 0 .925.925 0 0 1-1.85 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M3 6.75A3.75 3.75 0 0 1 6.75 3h10.5A3.75 3.75 0 0 1 21 6.75v10.5A3.75 3.75 0 0 1 17.25 21H6.75A3.75 3.75 0 0 1 3 17.25zM6.75 4.5A2.25 2.25 0 0 0 4.5 6.75v6.872l1.974-2.078a2.75 2.75 0 0 1 4.029.044l2.901 3.192c.091.1.245.11.347.022l1.858-1.579a2.75 2.75 0 0 1 3.725.15l.166.166V6.75a2.25 2.25 0 0 0-2.25-2.25zM4.5 17.25V15.8l3.062-3.223a1.25 1.25 0 0 1 1.83.02l2.902 3.192a1.75 1.75 0 0 0 2.429.156l1.857-1.579a1.25 1.25 0 0 1 1.694.069L19.5 15.66v1.589a2.25 2.25 0 0 1-2.25 2.25H6.75a2.25 2.25 0 0 1-2.25-2.25"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImage: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImage)
export default IconImage
