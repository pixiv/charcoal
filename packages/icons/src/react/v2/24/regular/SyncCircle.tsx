import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSynccircle = (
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
      d="M15.113 5.852a.74.74 0 0 1 .79-.236.75.75 0 0 1 .525.643l.28 2.702a.76.76 0 0 1-.17.562.74.74 0 0 1-.52.267l-2.682.19a.75.75 0 0 1-.718-.41.76.76 0 0 1 .092-.826l.613-.738a4.2 4.2 0 0 0-1.34-.22 4.2 4.2 0 0 0-3.895 2.653.75.75 0 1 1-1.392-.558c.843-2.104 2.888-3.596 5.286-3.596.838 0 1.632.182 2.348.51zM8.852 18.148a.74.74 0 0 1-.79.236.75.75 0 0 1-.524-.643l-.28-2.702a.76.76 0 0 1 .17-.562.74.74 0 0 1 .519-.267l2.682-.19a.75.75 0 0 1 .719.41.76.76 0 0 1-.093.826l-.613.738c.422.143.873.22 1.341.22a4.2 4.2 0 0 0 3.894-2.653.75.75 0 1 1 1.393.558c-.843 2.104-2.89 3.596-5.287 3.596a5.6 5.6 0 0 1-2.348-.51z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10m8.5-10a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSyncCircle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSynccircle)
export default IconSyncCircle
