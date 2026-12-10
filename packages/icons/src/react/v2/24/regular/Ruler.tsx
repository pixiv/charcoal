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
      clipRule="evenodd"
      d="M3.016 6.75A3.75 3.75 0 0 1 6.766 3h12.48c.966 0 1.75.784 1.75 1.75v4.339a.75.75 0 0 1-.75.75H9.856v10.407a.75.75 0 0 1-.75.75h-4.34a1.75 1.75 0 0 1-1.75-1.75zm5.34 1.589H6.96a.75.75 0 1 0 0 1.5h1.396v2.323H6.96a.75.75 0 0 0 0 1.5h1.396v2.324H6.96a.75.75 0 0 0 0 1.5h1.396v2.01h-3.59a.25.25 0 0 1-.25-.25V6.75a2.25 2.25 0 0 1 2.25-2.25h12.48a.25.25 0 0 1 .25.25v3.589h-1.992V6.944a.75.75 0 1 0-1.5 0v1.395H13.68V6.944a.75.75 0 1 0-1.5 0v1.395H9.856V6.944a.75.75 0 1 0-1.5 0z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconRuler: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRuler)
export default IconRuler
