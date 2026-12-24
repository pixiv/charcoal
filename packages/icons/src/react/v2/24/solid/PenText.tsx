import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPentext = (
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
      d="M8.373 3a.75.75 0 0 1 .695.466l3.477 8.491-1.15 1.15-.488-1.19H5.84l-1.38 3.367a.75.75 0 0 1-1.388-.568L7.68 3.466A.75.75 0 0 1 8.373 3m1.92 7.417-1.92-4.688-1.92 4.688z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M17.539 9.42a2.112 2.112 0 0 1 2.987 2.987L12.533 20.4c-.36.359-.822.597-1.324.68l-1.228.205a1.137 1.137 0 0 1-1.31-1.3l.196-1.237c.081-.508.32-.978.684-1.341z"
      fill="currentColor"
    />
  </svg>
)
export const IconPenTextSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPentext)
export default IconPenTextSolid
