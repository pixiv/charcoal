import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgArchive = (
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
      d="M3 5.5c0-.466 0-.699.076-.883a1 1 0 0 1 .541-.54C3.801 4 4.034 4 4.5 4h15c.466 0 .699 0 .883.076a1 1 0 0 1 .54.541c.077.184.077.417.077.883s0 .699-.076.883a1 1 0 0 1-.541.54C20.199 7 19.966 7 19.5 7h-15c-.466 0-.699 0-.883-.076a1 1 0 0 1-.54-.541C3 6.199 3 5.966 3 5.5"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M4 9.6c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C4.76 8 5.04 8 5.6 8h12.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C20 8.76 20 9.04 20 9.6v5.6c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C17.72 20 16.88 20 15.2 20H8.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C4 17.72 4 16.88 4 15.2zm6 .4a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconArchive24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgArchive)
export default IconArchive24
