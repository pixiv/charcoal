import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRuler = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3.016 6.75A3.75 3.75 0 0 1 6.766 3h12.48c.966 0 1.75.784 1.75 1.75v4.339a.75.75 0 0 1-.75.75h-1.992V7.694a.75.75 0 1 0-1.5 0v1.395H14.43V7.694a.75.75 0 1 0-1.5 0v1.395h-2.325V7.694a.75.75 0 0 0-1.5 0v1.395H7.71a.75.75 0 0 0 0 1.5h1.396v2.323H7.71a.75.75 0 1 0 0 1.5h1.396v2.324H7.71a.75.75 0 0 0 0 1.5h2.146v2.01a.75.75 0 0 1-.75.75h-4.34a1.75 1.75 0 0 1-1.75-1.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconRulerSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRuler)
export default IconRulerSolid
