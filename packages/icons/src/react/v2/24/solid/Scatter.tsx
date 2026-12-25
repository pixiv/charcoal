import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgScatter = (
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
      d="M17.442 5.284a1.238 1.238 0 1 0 .024-2.476 1.238 1.238 0 0 0-.024 2.476M6.146 8.022a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5m4.814 2.884a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m1.207 6.847a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0m7.35-6.125a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5M8.078 16.1a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0m-2.607-4.11a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0m7.255-5.772a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m-1.393 7.578a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0m8.69 1.81a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m-4.359-2.321a1.221 1.221 0 1 1-2.442 0 1.221 1.221 0 0 1 2.442 0M5.371 7.103a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m12.879 8.924a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0M7.53 18.354a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5m12.407 1.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0m-4.159-10.01a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m.246 9.284a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0M10.485 6.945A1.221 1.221 0 1 1 8.43 5.627a1.221 1.221 0 0 1 2.056 1.318"
      fill="currentColor"
    />
  </svg>
)
export const IconScatterSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgScatter)
export default IconScatterSolid
