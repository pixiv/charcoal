import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgEyeoff = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3.53 2.532A.749.749 0 1 0 2.47 3.59l2.898 2.897a14.6 14.6 0 0 0-3.083 4.081 3.36 3.36 0 0 0-.023 2.983c1.312 2.704 4.672 6.86 9.753 6.86 2.141 0 3.977-.738 5.482-1.794l3.005 3.004a.749.749 0 0 0 1.059-1.059zm10.997 13.115L8.353 9.473a4.436 4.436 0 0 0 6.173 6.174"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M21.77 13.552a14 14 0 0 1-2.056 3.064L7.84 4.743a9.04 9.04 0 0 1 4.174-1.032c2.537 0 4.648 1.07 6.271 2.445 1.618 1.37 2.785 3.067 3.46 4.413.47.938.483 2.035.023 2.983"
      fill="currentColor"
    />
  </svg>
)
export const IconEyeOffSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEyeoff)
export default IconEyeOffSolid
