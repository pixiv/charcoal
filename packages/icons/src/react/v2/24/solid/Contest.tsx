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
    <path
      d="M3.75 2a.75.75 0 0 0-.632 1.154l3.04 4.75a8.96 8.96 0 0 1 5.584-2.15L10.009 2.9v-.002a2.2 2.2 0 0 0-.465-.55c-.193-.161-.5-.348-.89-.348zm17.132 1.154-3.04 4.75a8.96 8.96 0 0 0-5.573-2.15l1.756-2.858a2.2 2.2 0 0 1 .463-.548c.193-.161.5-.348.89-.348h4.872a.75.75 0 0 1 .632 1.154M12 12.75a2 2 0 1 0 0 4 2 2 0 0 0 0-4"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 7.25a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15m-3.5 7.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconContestSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgContest)
export default IconContestSolid
