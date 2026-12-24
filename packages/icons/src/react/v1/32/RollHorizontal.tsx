import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRollHorizontal = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      d="m9 10.586 3.707 3.707a1 1 0 0 1-1.414 1.414L10 14.414V16a6 6 0 0 0 8.854 5.28 1 1 0 1 1 .953 1.758A8 8 0 0 1 8 16v-1.586l-1.293 1.293a1 1 0 0 1-1.414-1.414zm13 7V16a6 6 0 0 0-8.854-5.28 1 1 0 1 1-.953-1.758A8 8 0 0 1 24 16v1.585l1.293-1.292a1 1 0 0 1 1.414 1.414L23 21.414l-3.707-3.707a1 1 0 0 1 1.414-1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconRollHorizontal32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRollHorizontal)
export default IconRollHorizontal32
