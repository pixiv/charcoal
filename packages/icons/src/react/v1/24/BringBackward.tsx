import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBringBackward = (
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
      d="m16 19-4 4-4-4h3v-3a1 1 0 1 1 2 0v3zm-7-4.818-3.939-2.41a.845.845 0 1 0-.882 1.443L9 16.165zm6 1.983 4.814-2.945a.851.851 0 0 0-.889-1.453L15 14.17z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12.522 13.693a1 1 0 0 1-1.044 0L4.394 9.359a1 1 0 0 1 0-1.706l7.084-4.334a1 1 0 0 1 1.044 0l7.084 4.334a1 1 0 0 1 0 1.706zm0-8.383a1 1 0 0 0-1.044 0L6.26 8.506l5.218 3.196a1 1 0 0 0 1.044 0l5.218-3.196z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBringBackward24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBringBackward)
export default IconBringBackward24
