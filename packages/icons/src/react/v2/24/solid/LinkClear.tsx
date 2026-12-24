import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLinkclear = (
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
      d="M9.225 2.125c.621 0 1.125.504 1.125 1.125V5.1a1.125 1.125 0 0 1-2.25 0V3.25c0-.621.504-1.125 1.125-1.125M3.342 3.842c.44-.44 1.152-.44 1.591 0L6.241 5.15a1.125 1.125 0 1 1-1.59 1.591l-1.31-1.308a1.125 1.125 0 0 1 0-1.591M1.625 9.725c0-.621.504-1.125 1.125-1.125H4.6a1.125 1.125 0 0 1 0 2.25H2.75a1.125 1.125 0 0 1-1.125-1.125m16.65 5.55c0-.621.504-1.125 1.125-1.125h1.85a1.125 1.125 0 0 1 0 2.25H19.4a1.125 1.125 0 0 1-1.125-1.125m-.516 2.984c.44-.44 1.151-.44 1.59 0l1.309 1.308a1.125 1.125 0 0 1-1.591 1.591l-1.308-1.308a1.125 1.125 0 0 1 0-1.591m-2.984.516c.621 0 1.125.504 1.125 1.125v1.85a1.125 1.125 0 0 1-2.25 0V19.9c0-.621.504-1.125 1.125-1.125M12.747 4.539a5.154 5.154 0 0 1 7.289 7.289l-2.216 2.216a1.125 1.125 0 1 1-1.591-1.591l2.216-2.216a2.904 2.904 0 1 0-4.107-4.107l-2.673 2.673a1.125 1.125 0 0 1-1.591-1.591zM4.042 20.533a5.154 5.154 0 0 0 7.289 0l2.237-2.238a1.125 1.125 0 1 0-1.591-1.59L9.74 18.941a2.904 2.904 0 1 1-4.107-4.107l2.162-2.163a1.125 1.125 0 0 0-1.59-1.59l-2.163 2.162a5.154 5.154 0 0 0 0 7.289"
      fill="currentColor"
    />
  </svg>
)
export const IconLinkClearSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLinkclear)
export default IconLinkClearSolid
