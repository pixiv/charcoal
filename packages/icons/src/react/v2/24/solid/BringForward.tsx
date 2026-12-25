import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBringforward = (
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
      d="M13.453 2.67a2.71 2.71 0 0 0-2.906 0L2.802 7.58a1.727 1.727 0 0 0 0 2.918l3.468 2.2a2.24 2.24 0 0 1 .64-1.289l3.5-3.5a2.25 2.25 0 0 1 3.181 0l3.5 3.5c.362.362.575.817.639 1.288l3.468-2.199a1.727 1.727 0 0 0 0-2.917zM9.75 14.904l-.025-.016.025-.017z"
      fill="currentColor"
    />
    <path
      d="M9.75 18.25v-1.558l-.012-.008-5.976-3.79-.96.608a1.727 1.727 0 0 0 0 2.917l7.745 4.912c.887.562 2.02.562 2.906 0l7.745-4.911a1.727 1.727 0 0 0 0-2.918l-.96-.608-5.976 3.79-.012.007v1.559a2.25 2.25 0 0 1-4.5 0"
      fill="currentColor"
    />
    <path d="M14.25 14.871v.033l.025-.016z" fill="currentColor" />
    <path
      d="M16.03 13.53a.75.75 0 0 1-1.06 0l-2.22-2.22v6.94a.75.75 0 0 1-1.5 0v-6.94l-2.22 2.22a.75.75 0 0 1-1.06-1.06l3.5-3.5a.75.75 0 0 1 1.06 0l3.5 3.5a.75.75 0 0 1 0 1.06"
      fill="currentColor"
    />
  </svg>
)
export const IconBringForwardSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBringforward)
export default IconBringForwardSolid
