import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTexture = (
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
      d="M6.75 3A3.75 3.75 0 0 0 3 6.75v10.5A3.75 3.75 0 0 0 6.75 21h10.5A3.75 3.75 0 0 0 21 17.25V6.75A3.75 3.75 0 0 0 17.25 3zM4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h5.964v2.733l-2.232-.004H4.5zm0 1.98v2.538l.04-.001h2.405l2.792.005-.005-2.543zm0 4.036v2.514h1.694v-2.513H4.541zm0 4.014v.47a2.25 2.25 0 0 0 2.25 2.25h3.019v-2.72zm6.769 2.72h5.981a2.25 2.25 0 0 0 2.25-2.25v-.465h-6.034l-2.197-.004zm8.231-4.215v-2.507a1 1 0 0 1-.114.009h-2.378l-2.799-.006.005 2.504zm0-3.99v-2.56h-1.741v2.551h1.627q.059 0 .114.01m0-4.06V6.75a2.25 2.25 0 0 0-2.25-2.25h-3.036v2.735zm-8.263 4.04-.005-2.545 2.232.005h2.795v2.55zm-3.543 1.493 5.015.01.005 2.506-2.195-.004H7.694z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTexture: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTexture)
export default IconTexture
