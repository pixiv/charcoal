import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlert = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M19.746 10.755a7.75 7.75 0 1 0-15.5 0v4.79q.255-.045.52-.045h14.48q.256 0 .5.041zm-8.571-4.506a.75.75 0 0 1 0 1.5 2.595 2.595 0 0 0-2.595 2.595.75.75 0 0 1-1.5 0 4.095 4.095 0 0 1 4.095-4.095"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M19.246 17c.966 0 1.75.784 1.75 1.75v.5a1.75 1.75 0 0 1-1.75 1.75H4.766a1.75 1.75 0 0 1-1.75-1.75v-.5c0-.966.784-1.75 1.75-1.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconAlertSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlert)
export default IconAlertSolid
