import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAr = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M4.04 6.458A2.417 2.417 0 0 1 6.458 4.04h1.319a.75.75 0 1 0 0-1.5H6.458A3.917 3.917 0 0 0 2.54 6.458v1.319a.75.75 0 0 0 1.5 0zM16.224 2.54a.75.75 0 0 0 0 1.5h1.315a2.417 2.417 0 0 1 2.417 2.418v1.319a.75.75 0 0 0 1.5 0V6.458a3.917 3.917 0 0 0-3.917-3.917zM4.04 16.223a.75.75 0 0 0-1.5 0v1.324a3.917 3.917 0 0 0 3.917 3.917h1.32a.75.75 0 0 0 0-1.5h-1.32a2.417 2.417 0 0 1-2.417-2.417zm17.416 0a.75.75 0 0 0-1.5 0v1.316a2.417 2.417 0 0 1-2.417 2.417h-1.315a.75.75 0 0 0 0 1.5h1.315a3.917 3.917 0 0 0 3.917-3.917zM12.802 5.708a1.8 1.8 0 0 0-1.603 0l-4.28 2.14a2 2 0 0 0-.266.164L12 11.132l5.348-3.12a2 2 0 0 0-.267-.164zM5.93 9.45q0-.06.003-.12l5.317 3.1v5.886l-.051-.024-4.28-2.14a1.79 1.79 0 0 1-.99-1.603zm6.872 8.842-.052.024v-5.885l5.317-3.102q.004.06.004.121v5.1c0 .678-.383 1.298-.99 1.602z"
      fill="currentColor"
    />
  </svg>
)
export const IconArSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAr)
export default IconArSolid
