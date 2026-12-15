import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSelectimage = (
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
      d="M3.751 7.251a.75.75 0 0 1-.75-.75 3.5 3.5 0 0 1 3.5-3.5.75.75 0 1 1 0 1.5 2 2 0 0 0-2 2 .75.75 0 0 1-.75.75m0 9.502a.75.75 0 0 0-.75.75 3.5 3.5 0 0 0 3.5 3.5.75.75 0 0 0 0-1.5 2 2 0 0 1-2-2 .75.75 0 0 0-.75-.75m17.206.75a.75.75 0 0 0-1.5 0 2 2 0 0 1-2 2 .75.75 0 1 0 0 1.5 3.5 3.5 0 0 0 3.5-3.5M20.25 7.251a.75.75 0 0 0 .75-.75 3.5 3.5 0 0 0-3.5-3.5.75.75 0 0 0 0 1.5 2 2 0 0 1 2 2c0 .414.336.75.75.75M4.501 9.49a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0zm15.749-.75a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75M14.5 4.501a.75.75 0 0 0 0-1.5h-1a.75.75 0 0 0 0 1.5zm.735 15.752a.75.75 0 0 1-.75.75h-1a.75.75 0 1 1 0-1.5h1a.75.75 0 0 1 .75.75M4.501 13.486a.75.75 0 0 0-1.5 0v1a.75.75 0 1 0 1.5 0zm15.706-.75a.75.75 0 0 1 .75.75v1a.75.75 0 1 1-1.5 0v-1a.75.75 0 0 1 .75-.75M10.5 4.501a.75.75 0 0 0 0-1.5h-1a.75.75 0 1 0 0 1.5zm.764 15.752a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75m3.931-9.938a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M7.75 6A1.75 1.75 0 0 0 6 7.75v8.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0 0 18 16.25v-8.5A1.75 1.75 0 0 0 16.25 6zM7.5 7.75a.25.25 0 0 1 .25-.25h8.5a.25.25 0 0 1 .25.25v8.5a.25.25 0 0 1-.25.25h-.568l-.029-.03-3.58-3.581a2.75 2.75 0 0 0-3.89 0l-.683.684zm0 7.942v.558c0 .138.112.25.25.25h5.812l-2.55-2.55a1.25 1.25 0 0 0-1.768 0L7.53 15.664z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSelectImage: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSelectimage)
export default IconSelectImage
