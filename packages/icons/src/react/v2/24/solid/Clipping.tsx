import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgClipping = (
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
      d="M13.257 9A2.74 2.74 0 0 1 16 11.742v6.516A2.74 2.74 0 0 1 13.258 21H6.742A2.743 2.743 0 0 1 4 18.258v-6.516A2.743 2.743 0 0 1 6.742 9zM10.5 12.667c0 1.012.821 1.833 1.833 1.833H14.5v-2.167c0-1.012-.82-1.833-1.833-1.833H10.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M21.25 10.875a.75.75 0 0 1 .75.75v.538A2.837 2.837 0 0 1 19.163 15h-.538a.75.75 0 0 1 0-1.5h.538c.738 0 1.337-.599 1.337-1.337v-.538a.75.75 0 0 1 .75-.75m0-3.187a.75.75 0 0 1 .75.75v1.124a.75.75 0 0 1-1.5 0V8.439a.75.75 0 0 1 .75-.75M7.925 2.5a.75.75 0 0 1 0 1.5h-1.75a.35.35 0 0 0-.35.35v1.4h1.367c.498 0 .753.599.406.957L5.543 8.831a.565.565 0 0 1-.812 0L2.676 6.707a.564.564 0 0 1 .406-.957h1.244v-1.4a1.85 1.85 0 0 1 1.85-1.85zm5.45.5a.75.75 0 0 1 0 1.5h-.539c-.738 0-1.336.599-1.337 1.337v.538a.75.75 0 0 1-1.5 0v-.538A2.837 2.837 0 0 1 12.837 3zm5.788 0A2.837 2.837 0 0 1 22 5.837v.538a.75.75 0 0 1-1.5 0v-.538c0-.738-.599-1.337-1.337-1.337h-.538a.75.75 0 0 1 0-1.5zm-2.601 0a.75.75 0 0 1 0 1.5h-1.125a.75.75 0 0 1 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconClippingSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgClipping)
export default IconClippingSolid
