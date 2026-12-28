import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRotate = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.057 1.161a.75.75 0 0 0-1.053.124L9.077 3.728a.75.75 0 0 0 .124 1.053l2.442 1.927a.75.75 0 0 0 .93-1.177l-1.018-.803 1.204-.322a5.25 5.25 0 0 1 6.521 4.117l.307 1.665-1.157-.498a.75.75 0 1 0-.593 1.377l2.858 1.23a.75.75 0 0 0 .985-.393l1.23-2.858a.75.75 0 0 0-1.379-.592l-.517 1.201-.259-1.404a6.75 6.75 0 0 0-8.385-5.294l-.981.263.793-1.005a.75.75 0 0 0-.125-1.054"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M10.852 8.052a3.75 3.75 0 0 1 4.593 2.652l1.553 5.795a3.75 3.75 0 0 1-2.652 4.593l-5.795 1.553a3.75 3.75 0 0 1-4.593-2.652l-1.553-5.795a3.75 3.75 0 0 1 2.652-4.593zm3.144 3.04a2.25 2.25 0 0 0-2.756-1.591l-5.795 1.553a2.25 2.25 0 0 0-1.591 2.756l1.553 5.795a2.25 2.25 0 0 0 2.755 1.591l5.796-1.553a2.25 2.25 0 0 0 1.591-2.756z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconRotate: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRotate)
export default IconRotate
