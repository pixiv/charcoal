import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPalette = (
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
      d="M17.467 10.307a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5M14.58 6.36a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0M8.577 8.787a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5M7.53 11.926a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12.236 2.003A10 10 0 0 0 2.003 11.75 10 10 0 0 0 11.752 22h.02a2.39 2.39 0 0 0 1.87-3.874l-.005-.007-.005-.005a.915.915 0 0 1 .307-1.407c.307-.148.704-.161 1.313-.128l.178.01c.52.032 1.19.072 1.815-.098A6.45 6.45 0 0 0 22 10.267c0-2.085-1.119-4.175-2.858-5.714a10.2 10.2 0 0 0-6.906-2.55m-.022 1.5a8.502 8.502 0 0 0-.437 16.997.9.9 0 0 0 .791-.504.89.89 0 0 0-.1-.936 2.414 2.414 0 0 1 .818-3.703c.7-.338 1.468-.307 2.047-.276l.161.009h.01c.562.031.976.055 1.347-.047a4.95 4.95 0 0 0 3.188-2.69 4.94 4.94 0 0 0 .461-2.086c0-.481-.081-.976-.238-1.47-.35-1.106-1.078-2.204-2.114-3.121a8.7 8.7 0 0 0-5.903-2.173z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPalette: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPalette)
export default IconPalette
