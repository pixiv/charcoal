import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgGroup = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.76 9.507a2.278 2.278 0 1 1 4.556 0 2.278 2.278 0 0 1-4.557 0m2.278-.778a.778.778 0 1 0 0 1.556.778.778 0 0 0 0-1.556M5.5 15.31c0-1.729 1.4-3.13 3.129-3.13h.818a3.13 3.13 0 0 1 3.128 3.13 1.844 1.844 0 0 1-1.844 1.843H7.344A1.844 1.844 0 0 1 5.5 15.31m3.129-1.63c-.9 0-1.629.73-1.629 1.63 0 .19.154.343.344.343h3.387c.19 0 .344-.154.344-.344 0-.9-.729-1.628-1.628-1.628z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M13.219 17.15q.062.003.125.003h3.387a1.844 1.844 0 0 0 1.844-1.844c0-1.728-1.4-3.128-3.128-3.128h-.818c-.621 0-1.2.18-1.686.492.303.401.538.856.69 1.348.275-.214.62-.34.996-.34h.818c.9 0 1.628.729 1.628 1.628 0 .19-.154.344-.344.344h-2.925a3.1 3.1 0 0 1-.587 1.496"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M15.038 7.229a2.278 2.278 0 1 0 0 4.556 2.278 2.278 0 0 0 0-4.556m-.779 2.278a.778.778 0 1 1 1.557 0 .778.778 0 0 1-1.557 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zM3.5 8.45A2.95 2.95 0 0 1 6.45 5.5h11.1a2.95 2.95 0 0 1 2.95 2.95v7.1a2.95 2.95 0 0 1-2.95 2.95H6.45a2.95 2.95 0 0 1-2.95-2.95z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconGroup: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGroup)
export default IconGroup
