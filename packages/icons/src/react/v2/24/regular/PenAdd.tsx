import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPenadd = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.902 3.415a3.25 3.25 0 1 1 4.596 4.596L7.201 20.308a3.75 3.75 0 0 1-2.036 1.047l-1.89.314a1.75 1.75 0 0 1-2.016-2l.303-1.903a3.75 3.75 0 0 1 1.052-2.063zm3.536 1.06a1.75 1.75 0 0 0-2.475 0L3.674 16.764a2.25 2.25 0 0 0-.63 1.238l-.303 1.902a.25.25 0 0 0 .288.286l1.89-.315a2.25 2.25 0 0 0 1.222-.628L18.438 6.95a1.75 1.75 0 0 0 0-2.475"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M18 13.75a.75.75 0 0 1 .75.75v2.75h2.75a.75.75 0 0 1 0 1.5h-2.75v2.75a.75.75 0 0 1-1.5 0v-2.75H14.5a.75.75 0 0 1 0-1.5h2.75V14.5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconPenAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPenadd)
export default IconPenAdd
