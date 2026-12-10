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
      d="M11.344 3.928c.4-.254.911-.254 1.311 0L20.4 8.84a.237.237 0 0 1 0 .4l-3.805 2.413a6.5 6.5 0 0 1 2.803-.002l1.805-1.144a1.737 1.737 0 0 0 0-2.934l-7.744-4.91a2.72 2.72 0 0 0-2.918 0l-7.744 4.91a1.737 1.737 0 0 0 0 2.934l7.744 4.911c.407.258.865.398 1.327.42.233-.66.57-1.273.992-1.816l-.205.13c-.4.253-.91.253-1.31 0L3.6 9.238a.237.237 0 0 1 0-.4zm1.301 17.757a6.5 6.5 0 0 1-.742-1.427 1.2 1.2 0 0 1-.559-.186L3.6 15.16a.237.237 0 0 1 0-.4l1.81-1.148-1.4-.888-1.213.769a1.737 1.737 0 0 0 0 2.933l7.744 4.912a2.72 2.72 0 0 0 2.104.346m3.732-5.692a.385.385 0 1 0 0 .77.385.385 0 0 0 0-.77m2.861 3.631a.385.385 0 1 1 .77 0 .385.385 0 0 1-.77 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m-3.008-6.623a1.385 1.385 0 1 1 2.77 0 1.385 1.385 0 0 1-2.77 0m5.722-1.091a.5.5 0 0 1 0 .707l-4.721 4.721a.5.5 0 0 1-.707-.707l4.721-4.721a.5.5 0 0 1 .707 0m-1.091 2.952a1.385 1.385 0 1 0 0 2.77 1.385 1.385 0 0 0 0-2.77"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLayerOpacity: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayeropacity)
export default IconLayerOpacity
