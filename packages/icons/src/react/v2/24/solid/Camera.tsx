import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCamera = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M10.144 3c-1.493 0-2.869.885-3.43 2.296q-.182.456-.348.9h-.612a3.75 3.75 0 0 0-3.75 3.75v7.304A3.75 3.75 0 0 0 5.754 21h12.492a3.75 3.75 0 0 0 3.75-3.75V9.947a3.75 3.75 0 0 0-3.75-3.75h-.612q-.166-.446-.347-.9C16.725 3.884 15.349 3 13.857 3zm-2.58 10.104a4.427 4.427 0 1 1 8.855 0 4.427 4.427 0 0 1-8.855 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCameraSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCamera)
export default IconCameraSolid
