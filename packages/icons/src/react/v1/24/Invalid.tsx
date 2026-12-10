import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgInvalid = (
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
      d="M5 22a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10h4v4a3 3 0 0 1-3 3zm13-3a1 1 0 0 0 2 0v-2h-2zm-6.918-2.153a1.153 1.153 0 1 1-2.306 0 1.153 1.153 0 0 1 2.306 0m-.076-3.45c.037-.074.111-.194.157-.268.251-.368.601-.675.955-.985.819-.718 1.662-1.457 1.38-3.028-.268-1.559-1.514-2.84-3.073-3.072a3.69 3.69 0 0 0-4.087 2.574.845.845 0 0 0 .803 1.08h.185c.378 0 .682-.268.811-.6a1.84 1.84 0 0 1 2.122-1.18c.886.184 1.531 1.06 1.448 1.964-.062.704-.565 1.094-1.124 1.526-.348.27-.718.556-1.016.946a3 3 0 0 0-.128.174l-.047.066a3 3 0 0 0-.25.498q-.01.015-.008.028a3.8 3.8 0 0 0-.185 1.2h1.854c0-.231.028-.434.093-.628.009-.037.092-.268.11-.295"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconInvalid24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgInvalid)
export default IconInvalid24
