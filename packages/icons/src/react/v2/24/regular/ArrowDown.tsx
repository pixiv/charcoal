import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArrowdown = (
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
      d="M12.75 4a.75.75 0 0 0-1.5 0v13.19l-5.72-5.72a.75.75 0 0 0-1.06 1.06l7 7a.75.75 0 0 0 .53.22c.203 0 .387-.08.522-.212l.01-.009 6.998-6.999a.75.75 0 1 0-1.06-1.06l-5.72 5.72z"
      fill="currentColor"
    />
  </svg>
)
export const IconArrowDown: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArrowdown)
export default IconArrowDown
