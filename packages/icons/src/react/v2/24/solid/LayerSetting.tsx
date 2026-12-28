import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayersetting = (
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
      d="M13.454 2.67a2.71 2.71 0 0 0-2.907 0L2.802 7.581a1.727 1.727 0 0 0 0 2.917l7.745 4.911c.406.258.863.397 1.325.42a6.5 6.5 0 0 1 7.513-4.181l1.813-1.15a1.727 1.727 0 0 0 0-2.917zM9.886 16.451c.52.33 1.096.526 1.684.59q-.07.47-.07.96c0 1.364.42 2.63 1.139 3.676-.704.17-1.46.055-2.092-.346L2.802 16.42a1.727 1.727 0 0 1 0-2.917l1.217-.772zm7.211-.534a.403.403 0 1 0 0 .807.403.403 0 0 0 0-.807m1.807 3.36a.403.403 0 1 0 0 .807.403.403 0 0 0 0-.807"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m-.904-8.083c.6 0 1.11.375 1.312.903h2.378a.5.5 0 0 1 0 1h-2.378a1.404 1.404 0 0 1-2.623 0h-.57a.5.5 0 1 1 0-1h.57a1.4 1.4 0 0 1 1.311-.903m-1.882 4.264h2.378a1.404 1.404 0 0 1 2.624 0h.57a.5.5 0 1 1 0 1h-.57a1.404 1.404 0 0 1-2.624 0h-2.378a.5.5 0 1 1 0-1"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLayerSettingSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayersetting)
export default IconLayerSettingSolid
