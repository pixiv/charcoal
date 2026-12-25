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
      d="M3.53 2.47a.749.749 0 0 0-1.06 1.06l1.152 1.15A3.73 3.73 0 0 0 3 6.75v7.19l2.486-2.487a2.75 2.75 0 0 1 3.98.095l3.03 3.333a.25.25 0 0 0 .316.044l.651-.402 1.09 1.09-.952.588a1.75 1.75 0 0 1-2.215-.311l-3.03-3.334a1.25 1.25 0 0 0-1.809-.042L3 16.06v1.189A3.75 3.75 0 0 0 6.75 21h10.5c.765 0 1.476-.229 2.069-.622l1.183 1.183a.749.749 0 0 0 1.058-1.059zm13.569 11.57 3.847 3.847A4 4 0 0 0 21 17.25v-.677l-2.405-2.345a1.25 1.25 0 0 0-1.496-.188"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="m6.113 3.054 9.895 9.895.268-.165a2.75 2.75 0 0 1 3.366.37L21 14.477V6.75A3.75 3.75 0 0 0 17.25 3H6.75q-.326 0-.637.054M14 8.75a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageOffSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageoff)
export default IconImageOffSolid
