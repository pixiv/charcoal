import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayer = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M13.453 2.67a2.71 2.71 0 0 0-2.906 0L2.802 7.581a1.727 1.727 0 0 0 0 2.917l7.745 4.911c.887.563 2.02.563 2.906 0l7.745-4.91a1.727 1.727 0 0 0 0-2.918z"
      fill="currentColor"
    />
    <path
      d="m2.802 13.503 1.217-.772 5.867 3.72a3.95 3.95 0 0 0 4.228 0l5.867-3.72 1.217.772a1.727 1.727 0 0 1 0 2.917l-7.745 4.91a2.71 2.71 0 0 1-2.907 0l-7.744-4.91a1.727 1.727 0 0 1 0-2.917"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayer)
export default IconLayerSolid
