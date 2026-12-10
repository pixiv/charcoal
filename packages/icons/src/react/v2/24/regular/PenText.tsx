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
      d="M8.373 3a.75.75 0 0 1 .695.466l3.477 8.491-1.15 1.15-.488-1.19H5.84l-1.38 3.367a.75.75 0 0 1-1.388-.568L7.68 3.466A.75.75 0 0 1 8.373 3m1.92 7.417-1.92-4.688-1.92 4.688zM20.71 9.234a2.375 2.375 0 0 0-3.359 0l-7.987 7.987a2.7 2.7 0 0 0-.758 1.486l-.196 1.236a1.4 1.4 0 0 0 1.612 1.601l1.229-.204a2.7 2.7 0 0 0 1.466-.754l7.993-7.993a2.375 2.375 0 0 0 0-3.359m-2.298 1.06a.875.875 0 1 1 1.237 1.238l-7.993 7.993a1.2 1.2 0 0 1-.651.335l-1.092.182.175-1.1a1.2 1.2 0 0 1 .337-.66z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPenText: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPentext)
export default IconPenText
