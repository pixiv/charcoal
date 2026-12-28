import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSoftEdge = (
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
      d="M10.155 2.5a.75.75 0 1 0 0 1.5h.046l.046-.001.046.001h.046q.643 0 1.262.082a.75.75 0 0 0 .194-1.488 11 11 0 0 0-1.456-.094h-.046l-.046.001-.046-.001zm4.455.847a.75.75 0 0 0-.575 1.385 9.7 9.7 0 0 1 2.182 1.263.75.75 0 0 0 .914-1.19 11.2 11.2 0 0 0-2.521-1.458m4.58 3.517a.75.75 0 0 0-1.19.914 9.6 9.6 0 0 1 1.263 2.183.75.75 0 0 0 1.386-.575 11.2 11.2 0 0 0-1.459-2.522m2.212 5.336a.75.75 0 1 0-1.488.195q.082.62.082 1.262a.75.75 0 1 0 1.5 0q0-.74-.095-1.456M3.016 7.299a.75.75 0 0 1 .75-.75h6.673a6.75 6.75 0 0 1 6.75 6.75v6.947a.75.75 0 0 1-.75.75H3.766a.75.75 0 0 1-.75-.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconSoftEdgeSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSoftEdge)
export default IconSoftEdgeSolid
