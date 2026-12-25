import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSetting = (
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
      d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8m-2.5 4a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M10.852 2.002a2.376 2.376 0 0 0-2.376 2.376.876.876 0 0 1-1.314.758 2.376 2.376 0 0 0-3.247.87L2.768 7.994a2.376 2.376 0 0 0 .87 3.246.876.876 0 0 1 0 1.518 2.376 2.376 0 0 0-.87 3.246l1.147 1.987a2.376 2.376 0 0 0 3.246.87.877.877 0 0 1 1.315.76 2.377 2.377 0 0 0 2.377 2.377h2.294a2.377 2.377 0 0 0 2.377-2.377.877.877 0 0 1 1.315-.76 2.377 2.377 0 0 0 3.246-.87l1.147-1.987a2.377 2.377 0 0 0-.87-3.246.876.876 0 0 1 0-1.518 2.376 2.376 0 0 0 .87-3.247l-1.147-1.987a2.377 2.377 0 0 0-3.247-.87.876.876 0 0 1-1.314-.758 2.376 2.376 0 0 0-2.376-2.376zm-.876 2.376c0-.484.392-.876.876-.876h2.296c.484 0 .876.392.876.876 0 1.829 1.98 2.971 3.564 2.057a.877.877 0 0 1 1.198.32l1.147 1.988a.876.876 0 0 1-.32 1.197c-1.585.915-1.585 3.202 0 4.117a.876.876 0 0 1 .32 1.197l-1.147 1.987a.877.877 0 0 1-1.197.321c-1.585-.915-3.565.23-3.565 2.059a.877.877 0 0 1-.877.877h-2.294a.877.877 0 0 1-.877-.877c0-1.83-1.98-2.974-3.565-2.059a.876.876 0 0 1-1.197-.32l-1.147-1.988a.877.877 0 0 1 .32-1.197c1.585-.915 1.585-3.202 0-4.116a.876.876 0 0 1-.32-1.197l1.148-1.988a.876.876 0 0 1 1.197-.32c1.583.914 3.564-.229 3.564-2.058"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSetting: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSetting)
export default IconSetting
