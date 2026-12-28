import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSaturation = (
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
      d="M16.529 6.71a3.356 3.356 0 1 0-6.375-2.102 3.356 3.356 0 0 0 6.375 2.102M5.943 18.18a1.994 1.994 0 1 1 3.788 1.249 1.994 1.994 0 0 1-3.788-1.25M12 22.253a1 1 0 1 0 0-2 1 1 0 0 0 0 2M3.48 7.12a2.922 2.922 0 1 1 5.552 1.83A2.922 2.922 0 0 1 3.48 7.12m1.988 5.013a2.331 2.331 0 1 0-1.46 4.429 2.331 2.331 0 0 0 1.46-4.429m16.317 1.974a3.913 3.913 0 1 1-7.432-2.45 3.913 3.913 0 0 1 7.432 2.45"
      fill="currentColor"
    />
  </svg>
)
export const IconSaturationSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSaturation)
export default IconSaturationSolid
