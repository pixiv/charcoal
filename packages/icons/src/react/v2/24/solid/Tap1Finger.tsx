import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTap1Finger = (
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
      d="M11.005 1.75a7.274 7.274 0 0 0-7.027 5.392.75.75 0 1 0 1.449.388 5.775 5.775 0 0 1 11.156 0 .75.75 0 0 0 1.45-.388 7.275 7.275 0 0 0-7.028-5.392"
      fill="currentColor"
    />
    <path
      d="M11.005 4.254a4.64 4.64 0 0 0-4.484 3.44.75.75 0 1 0 1.449.389 3.142 3.142 0 0 1 6.07 0 .75.75 0 0 0 1.45-.388 4.64 4.64 0 0 0-4.485-3.441"
      fill="currentColor"
    />
    <path
      d="M11.07 7.374a1.39 1.39 0 0 1 1.392 1.39v1.653s.667.103 1.165.176c.456.066 1.191.454 1.909.832q.165.089.33.173c.315.164.748.392 1.185.622a3.28 3.28 0 0 1 1.751 2.912l-.006 2.092a4.65 4.65 0 0 1-4.65 4.65h-.765a5.4 5.4 0 0 1-4.074-1.848l-1.52-1.736a2.625 2.625 0 0 1 .468-3.878l1.425-1V8.763c0-.768.623-1.39 1.39-1.39"
      fill="currentColor"
    />
  </svg>
)
export const IconTap1FingerSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTap1Finger)
export default IconTap1FingerSolid
