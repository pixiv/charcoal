import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImageoff = (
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
      clipRule="evenodd"
      d="M3.53 2.47a.749.749 0 0 0-1.06 1.06l1.152 1.15A3.73 3.73 0 0 0 3 6.75v10.5A3.75 3.75 0 0 0 6.75 21h10.5c.765 0 1.476-.229 2.069-.622l1.183 1.183a.749.749 0 0 0 1.058-1.059zm14.69 16.81-3.483-3.484-.764.649a1.75 1.75 0 0 1-2.429-.156l-2.938-3.233a1.25 1.25 0 0 0-1.809-.042L4.5 15.31v1.939a2.25 2.25 0 0 0 2.25 2.25h10.5c.348 0 .677-.079.97-.22m-4.548-4.548L4.72 5.779c-.141.294-.22.623-.22.971v6.44l1.237-1.237a2.75 2.75 0 0 1 3.979.095l2.938 3.232c.091.1.245.11.347.022z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M18.572 13.805a2.75 2.75 0 0 0-2.336-.728L20.96 17.8q.04-.27.04-.551V6.75A3.75 3.75 0 0 0 17.25 3H6.75a4 4 0 0 0-.55.04L7.658 4.5h9.591a2.25 2.25 0 0 1 2.25 2.25v7.943z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M15.675 6.25a2.425 2.425 0 1 0 0 4.85 2.425 2.425 0 0 0 0-4.85m-.925 2.425a.925.925 0 1 1 1.849 0 .925.925 0 0 1-1.849 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageOff: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageoff)
export default IconImageOff
