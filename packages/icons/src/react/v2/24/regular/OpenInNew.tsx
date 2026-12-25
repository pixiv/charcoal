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
      d="M19.559 10.033a.75.75 0 0 0 1.5 0V3.67a.75.75 0 0 0-.75-.75h-6.365a.75.75 0 0 0 0 1.5h4.576l-8.05 8.05a.75.75 0 1 0 1.06 1.061l8.028-8.028z"
      fill="currentColor"
    />
    <path
      d="M10.961 5.747a.75.75 0 0 0-.75-.75H6.75A3.75 3.75 0 0 0 3 8.747v8.5a3.75 3.75 0 0 0 3.75 3.75h8.497a3.75 3.75 0 0 0 3.75-3.75v-3.453a.75.75 0 1 0-1.5 0v3.452a2.25 2.25 0 0 1-2.25 2.25H6.75a2.25 2.25 0 0 1-2.25-2.25V8.747a2.25 2.25 0 0 1 2.25-2.25h3.461a.75.75 0 0 0 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconOpenInNew: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOpenInNew)
export default IconOpenInNew
