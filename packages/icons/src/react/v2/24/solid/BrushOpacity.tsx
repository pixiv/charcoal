import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBrushopacity = (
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
      d="M16.105 3.423a3.25 3.25 0 1 1 4.596 4.597l-4.277 4.277a3.35 3.35 0 0 0-4.172 3.944 3.75 3.75 0 0 1-1.68.443l-.77.018c.063.265.091.535.09.798 0 .864-.302 1.742-.81 2.369l-.015.018c-.88 1.017-2.168 1.584-3.383 1.782-1.194.195-2.486.058-3.361-.547a.75.75 0 0 1-.14-1.108c.49-.565.64-1.153.8-1.893l.023-.107c.15-.701.337-1.571.994-2.365.63-.762 1.435-1.221 2.3-1.326q.5-.06.986.036l.088-.974a3.75 3.75 0 0 1 1.083-2.314zM5.155 16.604c.415-.5.886-.739 1.325-.792.44-.053.913.07 1.35.408.379.294.563.748.563 1.279 0 .539-.195 1.073-.469 1.417-.593.68-1.522 1.117-2.481 1.273-.59.096-1.13.077-1.562-.018.321-.612.455-1.214.568-1.733l.002-.009c.166-.77.285-1.317.705-1.825"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M15.525 13.425a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2m-.6 2.1a.6.6 0 1 1 1.2 0 .6.6 0 0 1-1.2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M22.13 14.93a.75.75 0 1 0-1.06-1.06l-7.2 7.2a.75.75 0 1 0 1.06 1.06z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18.375 20.475a2.1 2.1 0 1 1 4.2 0 2.1 2.1 0 0 1-4.2 0m2.1-.6a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBrushOpacitySolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBrushopacity)
export default IconBrushOpacitySolid
