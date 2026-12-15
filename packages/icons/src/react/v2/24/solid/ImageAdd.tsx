import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImageadd = (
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
      clipRule="evenodd"
      d="M6.75 3A3.75 3.75 0 0 0 3 6.75v8.44l.213-.213 3.261-3.433a2.75 2.75 0 0 1 4.029.044l2.29 2.52A6.49 6.49 0 0 1 18 11.5a6.5 6.5 0 0 1 3 .732V6.75A3.75 3.75 0 0 0 17.25 3zm5.688 6.03a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m9.393 12.597 2.616 2.878A6.5 6.5 0 0 0 11.5 18a6.5 6.5 0 0 0 .732 3H6.75A3.75 3.75 0 0 1 3 17.31l1.287-1.287 3.275-3.446a1.25 1.25 0 0 1 1.83.02"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m.5-2.25V18.5h2.25a.5.5 0 0 0 0-1H18.5v-2.25a.5.5 0 0 0-1 0v2.25h-2.25a.5.5 0 0 0 0 1h2.25v2.25a.5.5 0 0 0 1 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageadd)
export default IconImageAddSolid
