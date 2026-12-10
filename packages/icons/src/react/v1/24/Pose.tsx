import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPose = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M13 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-2 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7.555 1.832a1 1 0 0 0-1.11-1.664l-12 8a1 1 0 0 0 1.11 1.664L9 13.202v2.447l-3.78 4.726a1 1 0 0 0 1.561 1.25l3.7-4.625h3.039l3.7 4.625a1 1 0 1 0 1.561-1.25l-3.78-4.726V9.202zM11 15v-3.132l2-1.333V15z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPose24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPose)
export default IconPose24
