import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgInfo = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-2.5 9a1 1 0 0 1 1-1H12a1 1 0 0 1 1 1v5h1a1 1 0 1 1 0 2h-4a1 1 0 1 1 0-2h1v-4h-.5a1 1 0 0 1-1-1M12 5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconInfo24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgInfo)
export default IconInfo24
