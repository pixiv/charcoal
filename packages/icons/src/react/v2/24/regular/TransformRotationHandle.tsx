import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTransformrotationHandle = (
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
      d="M9.748 3.25a2.252 2.252 0 1 1 3.002 2.125V7.5h1.514V9H9.736V7.5h1.514V5.375A2.25 2.25 0 0 1 9.748 3.25M12 2.498a.752.752 0 1 0 0 1.505.752.752 0 0 0 0-1.505M8.377 9H6.772a2.26 2.26 0 0 1-1.268 1.124v3.796h-1.5v-3.796A2.253 2.253 0 1 1 6.95 7.5h1.426zM4.754 7.247a.752.752 0 1 0 0 1.505.752.752 0 0 0 0-1.505M17.228 9h-1.605V7.5h1.426a2.253 2.253 0 1 1 2.947 2.624v3.796h-1.5v-3.796A2.26 2.26 0 0 1 17.228 9m1.266-1.001a.752.752 0 1 1 1.504 0 .752.752 0 0 1-1.504 0m-12.99 7.327v2.796c.64.226 1.148.733 1.374 1.374h1.499v1.5H6.878a2.253 2.253 0 1 1-2.874-2.874v-2.796zm-.75 4.168a.752.752 0 1 0 0 1.505.752.752 0 0 0 0-1.505m13.742-1.372v-2.796h1.5v2.796a2.253 2.253 0 1 1-2.874 2.874h-1.499v-1.5h1.499a2.26 2.26 0 0 1 1.374-1.374m-.002 2.124a.752.752 0 1 1 1.505 0 .752.752 0 0 1-1.505 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M9.736 20.996v-1.5h4.528v1.5zM12 15.623a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
      fill="currentColor"
    />
  </svg>
)
export const IconTransformRotationHandle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTransformrotationHandle)
export default IconTransformRotationHandle
