import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgItemRemove = (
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
      d="M10.695 2.084a10 10 0 0 1 2.61 0 1 1 0 1 1-.259 1.984 8 8 0 0 0-2.092 0 1 1 0 1 1-.259-1.984M7.314 4.25a1 1 0 0 1-.184 1.402A8 8 0 0 0 5.652 7.13a1 1 0 1 1-1.586-1.218 10 10 0 0 1 1.846-1.846 1 1 0 0 1 1.402.184m9.372 0a1 1 0 0 1 1.402-.184 10 10 0 0 1 1.845 1.846 1 1 0 0 1-1.585 1.218 8 8 0 0 0-1.478-1.478 1 1 0 0 1-.184-1.402M3.206 9.833a1 1 0 0 1 .862 1.12 8 8 0 0 0 0 2.093 1 1 0 0 1-1.984.259 10 10 0 0 1 0-2.61 1 1 0 0 1 1.121-.862m17.589 0a1 1 0 0 1 1.12.862 10 10 0 0 1 0 2.61 1 1 0 1 1-1.983-.259 8 8 0 0 0 0-2.092 1 1 0 0 1 .863-1.121M4.25 16.686a1 1 0 0 1 1.402.184 8 8 0 0 0 1.478 1.478 1 1 0 1 1-1.218 1.585 10 10 0 0 1-1.846-1.845 1 1 0 0 1 .184-1.402m15.5 0a1 1 0 0 1 .183 1.402 10 10 0 0 1-1.845 1.845 1 1 0 0 1-1.218-1.585 8 8 0 0 0 1.478-1.478 1 1 0 0 1 1.402-.184m-9.917 4.109a1 1 0 0 1 1.12-.863 8 8 0 0 0 2.093 0 1 1 0 0 1 .259 1.984 10 10 0 0 1-2.61 0 1 1 0 0 1-.862-1.121"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconItemRemove24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgItemRemove)
export default IconItemRemove24
