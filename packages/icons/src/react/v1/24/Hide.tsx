import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHide = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="m7.89 1.55-1.79.895L16.11 22.45l1.79-.895zM1 12q2.565-4.35 5.593-6.336L8.407 9.29A4.5 4.5 0 0 0 12 16.5h.014l1.677 3.35Q12.86 20 12 20q-6.285 0-11-8"
      fill="currentColor"
    />
    <path
      d="M9.5 12q0-.228.04-.446l1.342 2.682A2.5 2.5 0 0 1 9.5 12m7.907 6.336-1.814-3.626A4.5 4.5 0 0 0 12 7.5h-.014l-1.677-3.35A9.5 9.5 0 0 1 12 4q6.285 0 11 8-2.565 4.35-5.593 6.336"
      fill="currentColor"
    />
    <path
      d="m14.46 12.446-1.342-2.683a2.5 2.5 0 0 1 1.342 2.683"
      fill="currentColor"
    />
  </svg>
)
export const IconHide24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHide)
export default IconHide24
