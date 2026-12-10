import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgQuestioncircle = (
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
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m-.824 5.545a2.783 2.783 0 0 1 2.42 4.992 2.6 2.6 0 0 0-.612.472c-.144.163-.18.282-.18.369v.131a.75.75 0 0 1-1.5 0v-.131c0-.57.261-1.029.557-1.363a4 4 0 0 1 .975-.772 1.283 1.283 0 1 0-1.932-1.114.75.75 0 0 1-1.5-.008 2.78 2.78 0 0 1 1.772-2.576m1.88 8.65a1 1 0 0 1-1 1h-.011a1 1 0 1 1 0-2h.011a1 1 0 0 1 1 1"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconQuestionCircleSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgQuestioncircle)
export default IconQuestionCircleSolid
