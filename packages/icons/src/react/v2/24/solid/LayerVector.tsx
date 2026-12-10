import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayervector = (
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
      d="M11.464 7a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0M8.75 10.197a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0m5.918-.5h.012a.5.5 0 1 1-.012 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M10.547 2.67a2.71 2.71 0 0 1 2.906 0l7.745 4.911a1.727 1.727 0 0 1 0 2.917l-7.744 4.911a2.71 2.71 0 0 1-2.907 0L2.802 10.5a1.727 1.727 0 0 1 0-2.918zm1.417 2.83a1.5 1.5 0 0 0-1.336.818H8.472a.5.5 0 0 0 0 1H9.8a3.2 3.2 0 0 0-.905 1.421 1.5 1.5 0 1 0 1.021.114 2.2 2.2 0 0 1 .815-.998 1.498 1.498 0 0 0 2.467-.001 2.2 2.2 0 0 1 .816.999 1.5 1.5 0 1 0 1.02-.114 3.2 3.2 0 0 0-.904-1.421h1.326a.5.5 0 1 0 0-1H13.3a1.5 1.5 0 0 0-1.336-.818"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m4.02 12.73-1.218.773a1.727 1.727 0 0 0 0 2.917l7.745 4.91c.887.563 2.02.563 2.906 0l7.745-4.91a1.727 1.727 0 0 0 0-2.917l-1.217-.772-5.867 3.72a3.95 3.95 0 0 1-4.228 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerVectorSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayervector)
export default IconLayerVectorSolid
