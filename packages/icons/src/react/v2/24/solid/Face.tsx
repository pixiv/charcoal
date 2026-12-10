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
      d="M20.47 4.328a7.67 7.67 0 0 0-6.426 0 1.25 1.25 0 0 0 1.047 2.27 5.17 5.17 0 0 1 4.332 0 1.25 1.25 0 0 0 1.047-2.27M4.433 3.742a1.25 1.25 0 0 0 0 2.5H4.9a5.77 5.77 0 0 1 5.771 5.772v2.38a1.25 1.25 0 1 0 2.5 0v-2.38A8.27 8.27 0 0 0 4.9 3.742z"
      fill="currentColor"
    />
    <path
      d="M6.51 13C7.333 13 8 12.328 8 11.5S7.333 10 6.51 10h-.02C5.667 10 5 10.672 5 11.5S5.667 13 6.49 13zm11 0c.823 0 1.49-.672 1.49-1.5s-.667-1.5-1.49-1.5h-.02c-.823 0-1.49.672-1.49 1.5s.667 1.5 1.49 1.5zm-6.256 5.985a6.77 6.77 0 0 1-4.12-1.95 1.24 1.24 0 0 0-.884-.367 1.25 1.25 0 0 0-.884 2.134 9.27 9.27 0 0 0 6.557 2.716m-.669-2.533a6.77 6.77 0 0 0 5.459-1.95 1.246 1.246 0 0 1 1.767 0 1.25 1.25 0 0 1 0 1.767 9.27 9.27 0 0 1-6.557 2.716"
      fill="currentColor"
    />
  </svg>
)
export const IconFaceSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFace)
export default IconFaceSolid
