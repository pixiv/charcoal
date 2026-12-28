import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPalette = (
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
      d="M12.235 2.004A10.001 10.001 0 0 0 11.753 22h.024a2.48 2.48 0 0 0 1.938-4.017l-.006-.007-.006-.007a.788.788 0 0 1 .265-1.212c.274-.132.636-.148 1.242-.115l.174.01c.512.03 1.195.072 1.832-.102A6.49 6.49 0 0 0 22 10.288c0-2.102-1.126-4.197-2.864-5.735a10.2 10.2 0 0 0-6.902-2.55m1.096 5.606a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m4.136 2.696a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m-7.64-2.769a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0M6.28 13.175a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPaletteSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPalette)
export default IconPaletteSolid
