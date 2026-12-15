import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLineSpacing = (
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
      d="M6.986 6.992A1 1 0 1 0 8.413 5.59l-2.2-2.24a1 1 0 0 0-1.427 0l-2.2 2.24a1 1 0 0 0 1.427 1.401l.237-.241v10.39l-.237-.24a1 1 0 0 0-1.427 1.4l1.664 1.695V20h.005l.53.54a1 1 0 0 0 1.428 0l.53-.54h.007v-.006L8.413 18.3a1 1 0 1 0-1.427-1.402l-.236.24V6.751zM11.75 4.25a1.25 1.25 0 1 0 0 2.5h9.5a1.25 1.25 0 0 0 0-2.5zm0 6.5a1.25 1.25 0 0 0 0 2.5h9.5a1.25 1.25 0 0 0 0-2.5zM10.5 18.5c0-.69.56-1.25 1.25-1.25h9.5a1.25 1.25 0 0 1 0 2.5h-9.5c-.69 0-1.25-.56-1.25-1.25"
      fill="currentColor"
    />
  </svg>
)
export const IconLineSpacingSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLineSpacing)
export default IconLineSpacingSolid
