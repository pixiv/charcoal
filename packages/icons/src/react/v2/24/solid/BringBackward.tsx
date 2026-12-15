import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBringbackward = (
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
      d="M13.453 2.67a2.71 2.71 0 0 0-2.906 0L2.802 7.58a1.727 1.727 0 0 0 0 2.918l3.51 2.226a2.25 2.25 0 0 1 3.448-1.338V8a2.25 2.25 0 1 1 4.5 0v3.372a2.25 2.25 0 0 1 3.428 1.352l3.51-2.226a1.727 1.727 0 0 0 0-2.917zM4.02 12.73l2.497 1.584q.153.286.392.527l3.5 3.5a2.25 2.25 0 0 0 3.182 0l3.5-3.5q.24-.241.392-.526l2.498-1.584 1.217.771a1.727 1.727 0 0 1 0 2.917l-7.745 4.912a2.71 2.71 0 0 1-2.906 0L2.802 16.42a1.727 1.727 0 0 1 0-2.918z"
      fill="currentColor"
    />
    <path
      d="M12.01 7.25a.75.75 0 0 1 .75.75v6.93l2.21-2.21a.75.75 0 0 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 0 1 1.06-1.06l2.23 2.23V8a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconBringBackwardSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBringbackward)
export default IconBringBackwardSolid
