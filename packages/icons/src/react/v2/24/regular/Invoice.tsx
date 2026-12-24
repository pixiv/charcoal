import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgInvoice = (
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
      d="M8 11.25a.75.75 0 0 0 0 1.5h8a.75.75 0 0 0 0-1.5zM7.25 15a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M8.5 5.25c-.69 0-1.25.56-1.25 1.25v2c0 .69.56 1.25 1.25 1.25h5c.69 0 1.25-.56 1.25-1.25v-2c0-.69-.56-1.25-1.25-1.25zm.25 3v-1.5h4.5v1.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M6.75 2A2.75 2.75 0 0 0 4 4.75v14.918c0 1.522 1.852 2.27 2.909 1.175a1.133 1.133 0 0 1 1.581-.048l.149.136a1.75 1.75 0 0 0 2.367 0l.194-.178a1.25 1.25 0 0 1 1.66-.029l.334.288a1.75 1.75 0 0 0 2.278 0l.404-.346a.94.94 0 0 1 1.322.1c.964 1.12 2.802.438 2.802-1.04V4.75A2.75 2.75 0 0 0 17.25 2zM5.5 4.75c0-.69.56-1.25 1.25-1.25h10.5c.69 0 1.25.56 1.25 1.25v14.976c0 .034-.009.048-.014.055a.1.1 0 0 1-.047.033.1.1 0 0 1-.058.006c-.009-.002-.024-.007-.047-.033a2.44 2.44 0 0 0-3.434-.26l-.404.346a.25.25 0 0 1-.325 0l-.335-.288a2.75 2.75 0 0 0-3.65.063l-.195.178a.25.25 0 0 1-.338 0l-.148-.136a2.633 2.633 0 0 0-3.676.111.191.191 0 0 1-.329-.133z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconInvoice: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgInvoice)
export default IconInvoice
