import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgContest = (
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
    <path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M12 2a8 8 0 0 0-6 13.292V22l6-2 6 2v-6.708A8 8 0 0 0 12 2m0 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconContest24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgContest)
export default IconContest24
