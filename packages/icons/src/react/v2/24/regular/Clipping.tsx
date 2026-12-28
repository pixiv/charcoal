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
      d="M7.926 4h-1.75a.35.35 0 0 0-.35.35v1.4h1.366c.499 0 .753.599.406.957L5.543 8.831a.565.565 0 0 1-.812 0L2.676 6.707a.565.565 0 0 1 .406-.957h1.244v-1.4a1.85 1.85 0 0 1 1.85-1.85h1.75a.75.75 0 1 1 0 1.5m10.699-1a.75.75 0 0 0 0 1.5h.538c.738 0 1.337.599 1.337 1.337v.538a.75.75 0 0 0 1.5 0v-.538A2.837 2.837 0 0 0 19.163 3zm2.625 4.688a.75.75 0 0 1 .75.75v1.124a.75.75 0 0 1-1.5 0V8.439a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M16 18.258A2.74 2.74 0 0 1 13.258 21H6.742A2.74 2.74 0 0 1 4 18.258v-6.516A2.74 2.74 0 0 1 6.742 9h6.516A2.74 2.74 0 0 1 16 11.742zM10 10.5H6.742c-.686 0-1.242.556-1.242 1.242v6.516c0 .686.556 1.242 1.242 1.242h6.516c.686 0 1.242-.556 1.242-1.242V15h-1.75A2.75 2.75 0 0 1 10 12.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M22 11.625a.75.75 0 0 0-1.5 0v.538c0 .738-.599 1.337-1.337 1.337h-.538a.75.75 0 0 0 0 1.5h.538A2.837 2.837 0 0 0 22 12.163zM14.688 3.75a.75.75 0 0 1 .75-.75h1.124a.75.75 0 0 1 0 1.5h-1.125a.75.75 0 0 1-.75-.75M12.837 3A2.837 2.837 0 0 0 10 5.837v.538a.75.75 0 0 0 1.5 0v-.538c0-.738.599-1.337 1.337-1.337h.538a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconClipping: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgClipping)
export default IconClipping
