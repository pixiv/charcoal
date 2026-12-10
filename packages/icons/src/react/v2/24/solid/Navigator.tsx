import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgNavigator = (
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
      d="M6.45 4A4.45 4.45 0 0 0 2 8.45v7.1A4.45 4.45 0 0 0 6.45 20h11.1A4.45 4.45 0 0 0 22 15.55v-7.1A4.45 4.45 0 0 0 17.55 4zm-.2 3.25a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1h5.5a1 1 0 0 0 1-1v-4.5a1 1 0 0 0-1-1z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconNavigatorSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgNavigator)
export default IconNavigatorSolid
