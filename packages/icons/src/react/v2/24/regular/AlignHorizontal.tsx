import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlignhorizontal = (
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
      d="M12 2a.75.75 0 0 1 .75.75v2.5h5.5c.966 0 1.75.784 1.75 1.75v2a1.75 1.75 0 0 1-1.75 1.75h-5.5v2.5H16c.966 0 1.75.784 1.75 1.75v2A1.75 1.75 0 0 1 16 18.75h-3.25v2.5a.75.75 0 0 1-1.5 0v-2.5H8A1.75 1.75 0 0 1 6.25 17v-2c0-.966.784-1.75 1.75-1.75h3.25v-2.5h-5.5A1.75 1.75 0 0 1 4 9V7c0-.966.784-1.75 1.75-1.75h5.5v-2.5A.75.75 0 0 1 12 2M5.75 6.75A.25.25 0 0 0 5.5 7v2c0 .138.112.25.25.25h12.5A.25.25 0 0 0 18.5 9V7a.25.25 0 0 0-.25-.25zm2.25 8a.25.25 0 0 0-.25.25v2c0 .138.112.25.25.25h8a.25.25 0 0 0 .25-.25v-2a.25.25 0 0 0-.25-.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAlignHorizontal: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlignhorizontal)
export default IconAlignHorizontal
