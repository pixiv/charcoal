import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSelectoff = (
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
      d="M3.53 2.47a.749.749 0 1 0-1.06 1.06l1.153 1.152A3.73 3.73 0 0 0 3 6.752a.75.75 0 0 0 1.5 0c0-.348.079-.678.22-.972l13.489 13.49c-.302.15-.642.235-1.002.235a.75.75 0 0 0 0 1.5 3.74 3.74 0 0 0 2.096-.64l1.167 1.166a.749.749 0 1 0 1.06-1.059zm16.202 14.203 1.177 1.178a4 4 0 0 0 .048-.597.75.75 0 0 0-1.225-.58M6.114 3.055 7.31 4.251a.75.75 0 0 0-.56-1.25q-.325 0-.636.054M3 17.254a.75.75 0 0 1 1.5 0 2.25 2.25 0 0 0 2.25 2.25.75.75 0 0 1 0 1.5A3.75 3.75 0 0 1 3 17.254M21 6.751a.75.75 0 0 1-1.5 0 2.25 2.25 0 0 0-2.25-2.25.75.75 0 0 1 0-1.5A3.75 3.75 0 0 1 21 6.751M3.75 8.74a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75M21 9.49a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0zm-5.765-5.739a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75m-.75 17.253a.75.75 0 0 0 0-1.5h-1a.75.75 0 1 0 0 1.5zM3.75 12.737a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75m17.207.75a.75.75 0 1 0-1.5 0v1a.75.75 0 0 0 1.5 0zm-9.693-9.736a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75m-.75 17.253a.75.75 0 0 0 0-1.5h-1a.75.75 0 0 0 0 1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconSelectOff: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSelectoff)
export default IconSelectOff
