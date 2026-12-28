import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDevice = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.006 18.789a1 1 0 0 0 0-2h-.017a1 1 0 1 0 0 2z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M8 2.002a2.75 2.75 0 0 0-2.75 2.75V19.25A2.75 2.75 0 0 0 8 21.999h8a2.75 2.75 0 0 0 2.75-2.75V4.752A2.75 2.75 0 0 0 16 2.002zm-1.25 2.75c0-.69.56-1.25 1.25-1.25h8c.69 0 1.25.56 1.25 1.25V19.25c0 .69-.56 1.25-1.25 1.25H8c-.69 0-1.25-.56-1.25-1.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconDevice: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDevice)
export default IconDevice
