import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCloud = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="m6.628 19.056-.053-.002h-.044A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.415 5.415 0 0 1-1.263 10.644z"
      fill="currentColor"
    />
  </svg>
)
export const IconCloudSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloud)
export default IconCloudSolid
