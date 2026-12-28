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
      d="M20.702 3.423a3.25 3.25 0 0 0-4.596 0l-7.648 7.648a3.75 3.75 0 0 0-1.083 2.314l-.088.974a3.2 3.2 0 0 0-.987-.036c-.865.105-1.67.564-2.3 1.326-.657.794-.844 1.664-.994 2.365l-.023.107c-.16.74-.31 1.328-.8 1.893a.75.75 0 0 0 .14 1.108c.875.605 2.167.742 3.36.547 1.216-.198 2.504-.765 3.384-1.782l.016-.018c.507-.627.81-1.505.81-2.37 0-.262-.028-.531-.09-.797l.77-.018a3.75 3.75 0 0 0 1.679-.442 3.36 3.36 0 0 1 .234-2.128l-.412.412a2.25 2.25 0 0 1-1.537.658l-1.1.027a.645.645 0 0 1-.657-.703l.089-.988a2.25 2.25 0 0 1 .65-1.388l7.647-7.648a1.75 1.75 0 0 1 2.475 2.475l-5.527 5.527a3.35 3.35 0 0 1 2.31-.189l4.278-4.277a3.25 3.25 0 0 0 0-4.597M5.156 16.604c.414-.5.885-.739 1.324-.792s.913.07 1.35.408c.379.294.563.748.563 1.279 0 .539-.195 1.073-.469 1.417-.593.68-1.522 1.117-2.481 1.273-.59.096-1.13.077-1.562-.018.321-.612.455-1.214.568-1.733l.002-.009c.166-.77.285-1.317.705-1.825"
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
      d="M22.13 14.93a.75.75 0 0 0-1.06-1.06l-7.2 7.2a.75.75 0 0 0 1.06 1.06z"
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
export const IconBrushOpacity: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBrushopacity)
export default IconBrushOpacity
