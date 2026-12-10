import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFileexport = (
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
      d="M5.5 5.75A2.25 2.25 0 0 1 7.75 3.5h3.5v3.75A3.75 3.75 0 0 0 15 11h3.5v1.25c.537 0 1.074.191 1.5.573V10.43a3.75 3.75 0 0 0-1.079-2.632l-4.612-4.68A3.75 3.75 0 0 0 11.64 2H7.75A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h8.556a2.26 2.26 0 0 1 .184-1.513 2 2 0 0 1-.24.013h-8.5a2.25 2.25 0 0 1-2.25-2.25zM18.299 9.5a2.3 2.3 0 0 0-.446-.65L13.24 4.17a2.3 2.3 0 0 0-.49-.376V7.25A2.25 2.25 0 0 0 15 9.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M17.97 13.97a.75.75 0 0 0 0 1.06l2.22 2.22H14a.75.75 0 0 0 0 1.5h6.19l-2.22 2.22a.75.75 0 1 0 1.06 1.06l3.5-3.5a.75.75 0 0 0 0-1.06l-3.5-3.5a.75.75 0 0 0-1.06 0"
      fill="currentColor"
    />
  </svg>
)
export const IconFileExport: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFileexport)
export default IconFileExport
