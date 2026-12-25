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
      d="M11.25 2v5.25A3.75 3.75 0 0 0 15 11h5v1.823a2.25 2.25 0 0 0-3.371 2.927H14a2.25 2.25 0 0 0 0 4.5h2.629a2.25 2.25 0 0 0-.323 1.75H7.75A3.75 3.75 0 0 1 4 18.25V5.75A3.75 3.75 0 0 1 7.75 2z"
      fill="currentColor"
    />
    <path
      d="M12.75 2.169V7.25A2.25 2.25 0 0 0 15 9.5h4.883a3.75 3.75 0 0 0-.962-1.702l-4.612-4.68a3.75 3.75 0 0 0-1.559-.95m5.22 11.802a.75.75 0 0 0 0 1.06l2.22 2.22H14a.75.75 0 0 0 0 1.5h6.19l-2.22 2.22a.75.75 0 1 0 1.06 1.06l3.5-3.5a.75.75 0 0 0 0-1.06l-3.5-3.5a.75.75 0 0 0-1.06 0"
      fill="currentColor"
    />
  </svg>
)
export const IconFileExportSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFileexport)
export default IconFileExportSolid
