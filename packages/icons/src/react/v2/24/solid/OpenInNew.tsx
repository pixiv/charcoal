import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgOpenInNew = (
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
      d="M18.941 9.503a1.19 1.19 0 1 0 2.381 0V3.846a1.19 1.19 0 0 0-1.19-1.19h-5.657a1.19 1.19 0 1 0 0 2.38h2.72l-7.079 7.08a1.25 1.25 0 0 0 1.768 1.768l7.057-7.057z"
      fill="currentColor"
    />
    <path
      d="M11.461 5.747c0-.69-.56-1.25-1.25-1.25H6.75a4.25 4.25 0 0 0-4.25 4.25v8.5a4.25 4.25 0 0 0 4.25 4.25h8.497a4.25 4.25 0 0 0 4.25-4.25v-3.453a1.25 1.25 0 0 0-2.5 0v3.452a1.75 1.75 0 0 1-1.75 1.75H6.75A1.75 1.75 0 0 1 5 17.246V8.747c0-.966.784-1.75 1.75-1.75h3.461c.69 0 1.25-.56 1.25-1.25"
      fill="currentColor"
    />
  </svg>
)
export const IconOpenInNewSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOpenInNew)
export default IconOpenInNewSolid
