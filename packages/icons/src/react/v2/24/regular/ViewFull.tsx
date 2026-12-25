import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgViewfull = (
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
      d="M5.766 3a2.75 2.75 0 0 0-2.75 2.75v2.64a.75.75 0 1 0 1.5 0V5.75c0-.69.56-1.25 1.25-1.25h2.12a.75.75 0 0 0 0-1.5zm10.36 0a.75.75 0 0 0 0 1.5h2.12c.69 0 1.25.56 1.25 1.25v2.64a.75.75 0 0 0 1.5 0V5.75A2.75 2.75 0 0 0 18.246 3zM4.516 15.607a.75.75 0 0 0-1.5 0v2.64a2.75 2.75 0 0 0 2.75 2.75h2.12a.75.75 0 0 0 0-1.5h-2.12c-.69 0-1.25-.56-1.25-1.25zm16.48 0a.75.75 0 0 0-1.5 0v2.64c0 .69-.56 1.25-1.25 1.25h-2.12a.75.75 0 0 0 0 1.5h2.12a2.75 2.75 0 0 0 2.75-2.75z"
      fill="currentColor"
    />
    <path
      d="M11.014 7.882a.75.75 0 1 0 .013-1.5l-3.924-.036a.75.75 0 0 0-.757.757l.035 3.924a.75.75 0 1 0 1.5-.013l-.018-2.09L15.14 16.2l-2.09-.019a.75.75 0 0 0-.014 1.5l3.925.035a.75.75 0 0 0 .757-.756l-.036-3.925a.75.75 0 1 0-1.5.014l.02 2.09-7.279-7.277z"
      fill="currentColor"
    />
  </svg>
)
export const IconViewFull: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgViewfull)
export default IconViewFull
