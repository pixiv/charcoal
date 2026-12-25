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
      d="M12.863 1.425a.863.863 0 0 0-1.726 0v1.247a.863.863 0 1 0 1.726 0zM2.298 5.11a.863.863 0 0 0-1.04 1.377l.994.752a.863.863 0 0 0 1.04-1.376zm20.445 1.377a.863.863 0 0 0-1.041-1.376l-.995.752a.863.863 0 0 0 1.04 1.376zM1 11.686a.863.863 0 0 0 0 1.726h.747a.863.863 0 0 0 0-1.726zm21.253 0a.863.863 0 0 0 0 1.726H23a.863.863 0 0 0 0-1.726zm-18.96 8.221a.863.863 0 1 0-1.04-1.376l-.796.602a.863.863 0 1 0 1.04 1.376zm18.455-1.376a.863.863 0 0 0-1.04 1.376l.795.602a.863.863 0 1 0 1.04-1.376z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M5.445 7.926a1.325 1.325 0 0 1 1.23-.831h10.65c.542 0 1.029.33 1.23.831l1.412 3.517a1.9 1.9 0 0 1-.38 2.01l-6.607 7.024a1.325 1.325 0 0 1-1.929.002l-6.635-7.025a1.9 1.9 0 0 1-.382-2.013zm1.348.669-1.228 3.06h12.87l-1.227-3.06zm5.221 10.72-5.818-6.16h11.613z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconGlow: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgGlow)
export default IconGlow
