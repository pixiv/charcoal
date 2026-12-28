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
      d="m11.892 2 1.684 6.283-2.352-.63L4.291 5.63A9.98 9.98 0 0 1 11.892 2m1.582.108 2.537 9.468 4.782-4.343a10.01 10.01 0 0 0-7.319-5.125m7.961 6.569-5.312 4.825-1.74 1.739 6.237 1.83A9.95 9.95 0 0 0 22 12c0-1.165-.2-2.284-.566-3.323m-1.724 9.691-6.954-2.041-2.35-.63L12.093 22a9.98 9.98 0 0 0 7.617-3.632m-9.198 3.522L7.996 12.5l-4.53 4.715a10 10 0 0 0 7.046 4.675m-7.765-6.092 5.093-5.302 1.756-1.755L3.38 6.927A9.95 9.95 0 0 0 2 12a10 10 0 0 0 .747 3.798m8.499-6.586 2.778.744.744 2.778-2.033 2.034-2.778-.744-.745-2.778z"
      fill="currentColor"
    />
  </svg>
)
export const IconShutterSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShutter)
export default IconShutterSolid
