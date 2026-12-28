import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayeropacity = (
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
      d="M13.454 2.67a2.71 2.71 0 0 0-2.907 0L2.802 7.581a1.727 1.727 0 0 0 0 2.917l7.745 4.911c.406.258.863.397 1.325.42a6.5 6.5 0 0 1 7.513-4.181l1.813-1.15a1.727 1.727 0 0 0 0-2.917zM9.886 16.451c.52.33 1.096.526 1.684.59a6.6 6.6 0 0 0-.07.96c0 1.364.42 2.63 1.139 3.676-.704.17-1.46.055-2.092-.346L2.802 16.42a1.727 1.727 0 0 1 0-2.917l1.217-.772zm6.491-.459a.385.385 0 1 0 0 .77.385.385 0 0 0 0-.77m2.861 3.631a.385.385 0 1 1 .77 0 .385.385 0 0 1-.77 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m-3.008-6.623a1.385 1.385 0 1 1 2.77 0 1.385 1.385 0 0 1-2.77 0m5.722-1.09a.5.5 0 0 1 0 .706l-4.721 4.722a.5.5 0 0 1-.707-.708l4.721-4.72a.5.5 0 0 1 .707 0m-1.091 2.951a1.385 1.385 0 1 0 0 2.77 1.385 1.385 0 0 0 0-2.77"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLayerOpacitySolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayeropacity)
export default IconLayerOpacitySolid
