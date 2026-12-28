import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayertext = (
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
      d="M10.547 2.67a2.71 2.71 0 0 1 2.906 0l7.745 4.911a1.727 1.727 0 0 1 0 2.917l-7.745 4.911a2.71 2.71 0 0 1-2.906 0L2.802 10.5a1.727 1.727 0 0 1 0-2.918zm1.805 3.002a.75.75 0 0 0-.835.001l-.538.362a.75.75 0 0 0 .836 1.245l.122-.082.4.267-2.982 2.002-.18-.12a.75.75 0 1 0-.832 1.248l1.196.797a.75.75 0 0 0 1.082-.969l3.065-2.058.515.342a.75.75 0 0 0 1.113.906l.538-.362a.75.75 0 0 0-.002-1.247z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m4.02 12.73-1.218.773a1.727 1.727 0 0 0 0 2.917l7.745 4.91c.887.563 2.02.563 2.906 0l7.745-4.91a1.727 1.727 0 0 0 0-2.917l-1.217-.772-5.867 3.72a3.95 3.95 0 0 1-4.228 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerTextSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayertext)
export default IconLayerTextSolid
