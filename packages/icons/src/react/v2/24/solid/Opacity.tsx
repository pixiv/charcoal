import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgOpacity = (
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
      d="M5.572 13.304h2.571v-2.576H5.572zM5.572 3A2.575 2.575 0 0 0 3 5.576h2.572zm5.142 0H8.143v2.576h2.571zm5.143 0h-2.571v2.576h2.571zM21 5.576A2.575 2.575 0 0 0 18.43 3v2.576zm-5.143 0v2.576h2.572V5.576z"
      fill="currentColor"
    />
    <path
      d="M10.714 5.576v2.576h2.572V5.576zm-2.571 0H5.572v2.576h2.571zM3 8.152v2.576h2.572V8.152zm7.714 0H8.143v2.576h2.571zm2.572 0v2.576h2.571V8.152zm5.143 0v2.576H21V8.152zm-2.572 2.576v2.576h2.572v-2.576zm-2.571 0h-2.572v2.576h2.572zm-2.572 2.576H8.143v2.576h2.571zm5.143 0h-2.571v2.576h2.571zm5.143 0h-2.57v2.576H21zm0 5.151h-2.57V21h.027A2.545 2.545 0 0 0 21 18.455m-2.571-2.575h-2.572v2.575h2.572zM13.286 21h2.571v-2.545h-2.571zm0-5.12h-2.572v2.575h2.572z"
      fill="currentColor"
    />
    <path
      d="M8.143 21h2.571v-2.545H8.143zm0-5.12H5.572v2.575h2.571zM3 13.304v2.576h2.572v-2.576zM5.572 21v-2.545H3A2.545 2.545 0 0 0 5.545 21z"
      fill="currentColor"
    />
  </svg>
)
export const IconOpacitySolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOpacity)
export default IconOpacitySolid
