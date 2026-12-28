import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgGlow = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.863 1.425a.863.863 0 0 0-1.726 0v1.247a.863.863 0 1 0 1.726 0zM2.298 5.11a.863.863 0 0 0-1.04 1.377l.994.752a.863.863 0 0 0 1.04-1.376zm20.445 1.377a.863.863 0 0 0-1.041-1.376l-.995.752a.863.863 0 0 0 1.04 1.376zM1 11.686a.863.863 0 0 0 0 1.726h.747a.863.863 0 0 0 0-1.726zm21.253 0a.863.863 0 0 0 0 1.726H23a.863.863 0 0 0 0-1.726zm-18.96 8.221a.863.863 0 1 0-1.04-1.376l-.796.602a.863.863 0 1 0 1.04 1.376zm18.455-1.376a.863.863 0 0 0-1.04 1.376l.795.602a.863.863 0 1 0 1.04-1.376zM5.34 7.885a1.44 1.44 0 0 1 1.334-.903h10.652c.587 0 1.115.358 1.334.903l1.412 3.516q.027.07.05.14H3.878q.022-.071.051-.141zm-1.217 5.382h15.756q-.093.138-.21.263l-6.608 7.024a1.44 1.44 0 0 1-2.092.002l-6.635-7.025a2 2 0 0 1-.211-.264"
      fill="currentColor"
    />
  </svg>
)
export const IconGlowSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGlow)
export default IconGlowSolid
