import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPencilDraw = (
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
      d="m4.44 14.29-.766 3.833a1 1 0 0 0 1.177 1.176l3.832-.766 7.248-7.248-4.242-4.242zm8.663-8.662 4.242 4.243 1.415-1.414a2 2 0 0 0 0-2.829l-1.415-1.414a2 2 0 0 0-2.828 0zM11 18a1 1 0 0 0 0 2h10a1 1 0 1 0 0-2z"
      fill="currentColor"
    />
  </svg>
)
export const IconPencilDraw24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPencilDraw)
export default IconPencilDraw24
