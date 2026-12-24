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
      d="M3 6.75A3.75 3.75 0 0 1 6.75 3h10.5A3.75 3.75 0 0 1 21 6.75v5.482a6.5 6.5 0 0 0-1.5-.558V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v6.872l1.974-2.078a2.75 2.75 0 0 1 4.029.044l2.29 2.52a6.5 6.5 0 0 0-.784 1.367l-2.616-2.878a1.25 1.25 0 0 0-1.831-.02L4.5 15.8v1.45a2.25 2.25 0 0 0 2.25 2.25h4.924c.125.528.314 1.03.558 1.5H6.75A3.75 3.75 0 0 1 3 17.25z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M14.188 6.604a2.425 2.425 0 1 0 0 4.85 2.425 2.425 0 0 0 0-4.85m-.924 2.425a.925.925 0 1 1 1.849 0 .925.925 0 0 1-1.85 0M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m.5-2.25V18.5h2.25a.5.5 0 0 0 0-1H18.5v-2.25a.5.5 0 0 0-1 0v2.25h-2.25a.5.5 0 0 0 0 1h2.25v2.25a.5.5 0 0 0 1 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImageadd)
export default IconImageAdd
