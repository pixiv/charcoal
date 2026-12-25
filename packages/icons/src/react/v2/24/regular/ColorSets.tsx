import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgColorSets = (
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
      d="m10.447 11.124 1.65-1.65.37-4.233a1.25 1.25 0 0 1 1.354-1.136l1.992.174c.47.041.857.338 1.036.742a4.2 4.2 0 0 1 1.443-.43 2.75 2.75 0 0 0-2.348-1.806l-1.992-.174a2.75 2.75 0 0 0-2.98 2.5zM8.76 12.811l-1.216 1.216-.01.01L5.61 6.853a2.75 2.75 0 0 1 1.945-3.368l1.931-.517q.389-.104.77-.094a4.2 4.2 0 0 0-.71 1.63l-1.603.43a1.25 1.25 0 0 0-.884 1.531zm-2.634 1.762.34 1.274a4.3 4.3 0 0 0-.164 1.024l-4.497-4.497a2.75 2.75 0 0 1 0-3.889L3.22 7.071a2.7 2.7 0 0 1 .813-.562q.031.367.13.734l.214.802a1 1 0 0 0-.096.087L2.866 9.546a1.25 1.25 0 0 0 0 1.768zm6.501 3.198a1 1 0 0 1-1.414 0l-.007-.007a1 1 0 0 1 1.414-1.414l.007.007a1 1 0 0 1 0 1.414"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M10.14 20.513a2.75 2.75 0 0 0 3.89 0l8.217-8.218a2.75 2.75 0 0 0 0-3.89L20.712 6.87a2.75 2.75 0 0 0-3.89 0l-8.218 8.218a2.75 2.75 0 0 0 0 3.89zm2.829-1.06a1.25 1.25 0 0 1-1.768 0l-1.536-1.537a1.25 1.25 0 0 1 0-1.767l2.616-2.616 3.303 3.304zm3.676-3.677 2.119-2.12-3.303-3.303-2.12 2.12zm-.124-6.483 3.304 3.303 1.361-1.362a1.25 1.25 0 0 0 0-1.768l-1.535-1.535a1.25 1.25 0 0 0-1.768 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconColorSets: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgColorSets)
export default IconColorSets
