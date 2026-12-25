import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAddPeople = (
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
      d="M17 3a1 1 0 0 1 1 1v2h2a1 1 0 1 1 0 2h-2v2a1 1 0 1 1-2 0V8h-2a1 1 0 1 1 0-2h2V4a1 1 0 0 1 1-1"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M8.5 14.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5m0 0c-3.038 0-5.5 2.381-5.5 5.318V20a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-.182c0-2.937-2.462-5.318-5.5-5.318"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAddPeople24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAddPeople)
export default IconAddPeople24
