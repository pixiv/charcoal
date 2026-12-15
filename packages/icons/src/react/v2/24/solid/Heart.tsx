import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHeart = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12 5.473C10.813 4.225 9.26 3.655 7.723 3.79c-1.677.15-3.248 1.132-4.247 2.81-1.61 2.71-1.199 6.407 1.02 8.555l5.128 4.966.007.007.373.352a2.916 2.916 0 0 0 3.992 0l.366-.346.007-.006 5.135-4.973c2.218-2.148 2.63-5.845 1.02-8.554-.999-1.68-2.57-2.661-4.247-2.81-1.537-.137-3.09.433-4.277 1.68"
      fill="currentColor"
    />
  </svg>
)
export const IconHeartSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHeart)
export default IconHeartSolid
