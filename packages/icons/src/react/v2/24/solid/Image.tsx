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
      d="M6.75 3A3.75 3.75 0 0 0 3 6.75v8.44l.213-.213 3.261-3.433a2.75 2.75 0 0 1 4.029.044l2.901 3.192c.091.1.245.11.347.022l1.882-1.6a2.75 2.75 0 0 1 3.692.119L21 14.941V6.75A3.75 3.75 0 0 0 17.25 3zm5.688 6.03a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m21 17-.03.03-.996-.995-1.692-1.636a1.25 1.25 0 0 0-1.678-.053l-1.881 1.599a1.75 1.75 0 0 1-2.429-.156l-2.901-3.192a1.25 1.25 0 0 0-1.831-.02l-3.275 3.446L3 17.31A3.75 3.75 0 0 0 6.75 21h10.5A3.75 3.75 0 0 0 21 17.25z"
      fill="currentColor"
    />
  </svg>
)
export const IconImageSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImage)
export default IconImageSolid
