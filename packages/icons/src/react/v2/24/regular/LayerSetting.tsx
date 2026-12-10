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
      d="M11.344 3.928c.4-.254.911-.254 1.311 0L20.4 8.84a.237.237 0 0 1 0 .4l-3.805 2.413a6.5 6.5 0 0 1 2.803-.002l1.805-1.144a1.737 1.737 0 0 0 0-2.934l-7.744-4.91a2.72 2.72 0 0 0-2.918 0l-7.744 4.91a1.737 1.737 0 0 0 0 2.934l7.744 4.911c.407.258.865.398 1.327.42.233-.66.57-1.273.992-1.816l-.205.13c-.4.253-.91.253-1.31 0L3.6 9.238a.237.237 0 0 1 0-.4zm1.301 17.757a6.5 6.5 0 0 1-.742-1.427 1.2 1.2 0 0 1-.559-.186L3.6 15.16a.237.237 0 0 1 0-.4l1.81-1.148-1.4-.888-1.213.769a1.737 1.737 0 0 0 0 2.933l7.744 4.912a2.72 2.72 0 0 0 2.104.346m4.452-5.767a.404.404 0 1 0 0 .807.404.404 0 0 0 0-.807m1.807 3.36a.403.403 0 1 0 0 .807.403.403 0 0 0 0-.807"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m-.904-8.083c.6 0 1.11.375 1.312.903h2.378a.5.5 0 1 1 0 1h-2.378a1.404 1.404 0 0 1-2.624 0h-.57a.5.5 0 1 1 0-1h.57a1.4 1.4 0 0 1 1.312-.903m-1.882 4.264h2.377a1.404 1.404 0 0 1 2.624 0h.57a.5.5 0 1 1 0 1h-.57a1.404 1.404 0 0 1-2.623 0h-2.378a.5.5 0 0 1 0-1"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLayerSetting: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayersetting)
export default IconLayerSetting
