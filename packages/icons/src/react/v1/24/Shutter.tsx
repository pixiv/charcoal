import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShutter = (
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
      d="m15.277 9.145-2.69-1.954-4.53-3.283A9 9 0 0 1 12.034 3a8.96 8.96 0 0 1 4.779 1.394zm3.2-3.395-2.749 8.484 4.994-.006a9 9 0 0 0 .26-2.793 8.97 8.97 0 0 0-2.505-5.684m1.47 10.478-8.92.007 1.549 4.746a8.95 8.95 0 0 0 3.802-1.117 9.04 9.04 0 0 0 3.569-3.636m-9.513 4.635-2.763-8.48-4.037 2.94a9.03 9.03 0 0 0 3.644 4.34c.95.585 2.016 1 3.156 1.2M3.086 13.25 10.297 8 6.255 5.072A8.98 8.98 0 0 0 3 12q.001.636.086 1.25"
      fill="currentColor"
    />
  </svg>
)
export const IconShutter24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShutter)
export default IconShutter24
