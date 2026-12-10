import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgView = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M8 3C4 3 1 8 1 8s3 5 7 5 7-5 7-5-3-5-7-5m0 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconView16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgView)
export default IconView16
