import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShareios = (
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
      d="M7.75 8.5A3.75 3.75 0 0 0 4 12.25v6A3.75 3.75 0 0 0 7.75 22h8.5A3.75 3.75 0 0 0 20 18.25v-6a3.75 3.75 0 0 0-3.75-3.75zm7.22-2.22a.75.75 0 1 0 1.06-1.06l-3.5-3.5a.75.75 0 0 0-1.06 0l-3.5 3.5a.75.75 0 0 0 1.06 1.06l2.22-2.22V14a.75.75 0 0 0 1.5 0V4.06z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShareIosSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShareios)
export default IconShareIosSolid
