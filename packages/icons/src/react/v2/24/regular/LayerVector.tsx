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
      clipRule="evenodd"
      d="M11.964 5.5a1.5 1.5 0 0 0-1.336.817H8.472a.5.5 0 0 0 0 1H9.8a3.2 3.2 0 0 0-.905 1.422 1.5 1.5 0 1 0 1.021.113 2.2 2.2 0 0 1 .815-.998 1.498 1.498 0 0 0 2.467 0 2.2 2.2 0 0 1 .816.998 1.5 1.5 0 1 0 1.02-.113 3.2 3.2 0 0 0-.904-1.422h1.326a.5.5 0 0 0 0-1H13.3a1.5 1.5 0 0 0-1.336-.817m-.5 1.5a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0M8.75 10.197a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0m5.906-.5h.024a.5.5 0 1 1-.024 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M10.541 2.661a2.72 2.72 0 0 1 2.918 0l7.744 4.911a1.737 1.737 0 0 1 0 2.934l-7.744 4.911a2.72 2.72 0 0 1-2.918 0l-7.744-4.91a1.737 1.737 0 0 1 0-2.935zm2.114 1.267c-.4-.254-.91-.254-1.31 0L3.6 8.84a.237.237 0 0 0 0 .4l7.744 4.911c.4.254.911.254 1.311 0L20.4 9.24a.237.237 0 0 0 0-.4z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m4.01 12.725-1.213.769a1.737 1.737 0 0 0 0 2.933l7.744 4.912c.89.564 2.027.564 2.918 0l7.744-4.912a1.737 1.737 0 0 0 0-2.933l-1.213-.77-1.4.889 1.81 1.148a.237.237 0 0 1 0 .4l-7.745 4.91c-.4.255-.91.255-1.31 0L3.6 15.162a.237.237 0 0 1 0-.4l1.81-1.148z"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerVector: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayervector)
export default IconLayerVector
