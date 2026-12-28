import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSquares2X2 = (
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
      d="M5.75 3A2.75 2.75 0 0 0 3 5.75V8.5a2.75 2.75 0 0 0 2.75 2.75H8.5a2.75 2.75 0 0 0 2.75-2.75V5.75A2.75 2.75 0 0 0 8.5 3zM4.5 5.75c0-.69.56-1.25 1.25-1.25H8.5c.69 0 1.25.56 1.25 1.25V8.5c0 .69-.56 1.25-1.25 1.25H5.75c-.69 0-1.25-.56-1.25-1.25zm1.25 7A2.75 2.75 0 0 0 3 15.5v2.75A2.75 2.75 0 0 0 5.75 21H8.5a2.75 2.75 0 0 0 2.75-2.75V15.5a2.75 2.75 0 0 0-2.75-2.75zM4.5 15.5c0-.69.56-1.25 1.25-1.25H8.5c.69 0 1.25.56 1.25 1.25v2.75c0 .69-.56 1.25-1.25 1.25H5.75c-.69 0-1.25-.56-1.25-1.25zm8.25-9.75A2.75 2.75 0 0 1 15.5 3h2.75A2.75 2.75 0 0 1 21 5.75V8.5a2.75 2.75 0 0 1-2.75 2.75H15.5a2.75 2.75 0 0 1-2.75-2.75zM15.5 4.5c-.69 0-1.25.56-1.25 1.25V8.5c0 .69.56 1.25 1.25 1.25h2.75c.69 0 1.25-.56 1.25-1.25V5.75c0-.69-.56-1.25-1.25-1.25zm0 8.25a2.75 2.75 0 0 0-2.75 2.75v2.75A2.75 2.75 0 0 0 15.5 21h2.75A2.75 2.75 0 0 0 21 18.25V15.5a2.75 2.75 0 0 0-2.75-2.75zm-1.25 2.75c0-.69.56-1.25 1.25-1.25h2.75c.69 0 1.25.56 1.25 1.25v2.75c0 .69-.56 1.25-1.25 1.25H15.5c-.69 0-1.25-.56-1.25-1.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSquares2X2: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSquares2X2)
export default IconSquares2X2
