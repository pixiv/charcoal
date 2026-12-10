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
      d="M10.94 2.09a3.25 3.25 0 1 0 2.12 6.145 3.25 3.25 0 0 0-2.12-6.144m-.594 3.644a1.75 1.75 0 1 1 3.308-1.142 1.75 1.75 0 0 1-3.308 1.142"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M4.498 4.442a.75.75 0 0 1 1.06.057l4.42 4.914h3.867l4.607-4.925a.75.75 0 0 1 1.096 1.024l-4.623 4.942v10.779a.75.75 0 0 1-1.5 0V15.75H8.159l1.364 3.192a.75.75 0 1 1-1.38.59l-1.81-4.237a.75.75 0 0 1 .69-1.045h1.98v-3.678l-4.56-5.07a.75.75 0 0 1 .055-1.06m8.927 6.471v3.337h-2.922v-3.337z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPose: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPose)
export default IconPose
