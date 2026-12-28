import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFace = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M20.26 4.782a7.17 7.17 0 0 0-6.007 0 .75.75 0 0 0 .629 1.362 5.67 5.67 0 0 1 4.75 0 .75.75 0 0 0 .629-1.362m-15.828-.54a.75.75 0 0 0 0 1.5H4.9a6.27 6.27 0 0 1 6.27 6.272v2.38a.75.75 0 0 0 1.5 0v-2.38A7.77 7.77 0 0 0 4.9 4.242zm2.075 8.508c.686 0 1.242-.56 1.242-1.25s-.556-1.25-1.242-1.25h-.016c-.686 0-1.242.56-1.242 1.25s.556 1.25 1.242 1.25zm11 0c.686 0 1.242-.56 1.242-1.25s-.556-1.25-1.242-1.25h-.016c-.686 0-1.242.56-1.242 1.25s.556 1.25 1.242 1.25zM5.837 17.292a.75.75 0 0 1 .943.096 7.275 7.275 0 0 0 10.286 0 .75.75 0 0 1 1.062 1.06h-.001a8.773 8.773 0 0 1-12.406.002l-.001-.001a.75.75 0 0 1 .117-1.157"
      fill="currentColor"
    />
  </svg>
)
export const IconFace: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFace)
export default IconFace
