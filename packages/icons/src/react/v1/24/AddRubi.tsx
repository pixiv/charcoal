import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAddRubi = (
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
      d="M2.5 6a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v10.5a.5.5 0 0 1-.5.5.5.5 0 0 0-.5.5v.5a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2 1 1 0 0 0 1-1zm7 0a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1H9a.5.5 0 0 0 .5-.5.5.5 0 0 1 .5-.5h.5a1 1 0 1 0 0-2 1 1 0 0 1-1-1zm7 0a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1v10.5a.5.5 0 0 0 .5.5.5.5 0 0 1 .5.5v.5a1 1 0 0 0 1 1h6a1 1 0 1 0 0-2h-4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h4a1 1 0 1 0 0-2h-4a1 1 0 0 1-1-1zm4-.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0zm3 0a.5.5 0 0 0-1 0v2a.5.5 0 0 0 1 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconAddRubi24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAddRubi)
export default IconAddRubi24
