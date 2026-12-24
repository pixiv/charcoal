import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUpload = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M25 15q0 .127-.004.255A4.502 4.502 0 0 1 23.5 24h-14a5.5 5.5 0 0 1-.25-10.994A8 8 0 0 1 25 15m-9-.414 4.707 4.707a1 1 0 0 1-1.414 1.414L17 18.414V26a1 1 0 1 1-2 0v-7.586l-2.293 2.293a1 1 0 0 1-1.414-1.414z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconUpload32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUpload)
export default IconUpload32
