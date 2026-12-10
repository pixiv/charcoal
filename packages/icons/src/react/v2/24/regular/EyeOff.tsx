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
      d="M3.53 2.532A.749.749 0 1 0 2.47 3.59l2.898 2.897a14.6 14.6 0 0 0-3.083 4.081 3.36 3.36 0 0 0-.023 2.983c1.312 2.704 4.672 6.86 9.753 6.86 2.141 0 3.977-.738 5.482-1.794l3.005 3.004a.749.749 0 0 0 1.059-1.059zm13.561 15.68-.284-.285.278.324zm-.675-.675-1.89-1.89a4.436 4.436 0 0 1-6.173-6.174L6.43 7.55a13 13 0 0 0-2.804 3.692 1.86 1.86 0 0 0-.014 1.655c1.22 2.512 4.187 6.014 8.405 6.014 1.674 0 3.151-.552 4.4-1.374M9.44 10.56a2.936 2.936 0 0 0 4 4z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M18.652 15.555a12.4 12.4 0 0 0 1.768-2.658 1.86 1.86 0 0 0-.015-1.655c-.602-1.202-1.652-2.726-3.088-3.942-1.43-1.21-3.211-2.089-5.302-2.089a7.5 7.5 0 0 0-3.05.656L7.84 4.743a9.04 9.04 0 0 1 4.174-1.032c2.537 0 4.648 1.07 6.271 2.445 1.618 1.37 2.785 3.067 3.46 4.413.47.938.483 2.035.023 2.983a14 14 0 0 1-2.055 3.064z"
      fill="currentColor"
    />
  </svg>
)
export const IconEyeOff: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEyeoff)
export default IconEyeOff
