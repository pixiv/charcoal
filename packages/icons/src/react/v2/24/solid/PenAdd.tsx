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
      d="M20.501 3.415a3.25 3.25 0 0 0-4.596 0L3.617 15.703a3.75 3.75 0 0 0-1.052 2.063l-.303 1.903a1.75 1.75 0 0 0 2.016 2l1.89-.314a3.75 3.75 0 0 0 2.036-1.047L20.501 8.01a3.25 3.25 0 0 0 0-4.596M18 13.75a.75.75 0 0 1 .75.75v2.75h2.75a.75.75 0 0 1 0 1.5h-2.75v2.75a.75.75 0 1 1-1.5 0v-2.75H14.5a.75.75 0 1 1 0-1.5h2.75V14.5a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconPenAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPenadd)
export default IconPenAddSolid
