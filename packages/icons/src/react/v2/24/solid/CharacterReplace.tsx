import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCharacterreplace = (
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
      d="M3.61 12.611a5.5 5.5 0 1 1 7.78 7.779 5.5 5.5 0 0 1-7.78-7.779m5.946 4.948a.75.75 0 0 0-1.058.078 1.3 1.3 0 0 1-.413.341 1.3 1.3 0 0 1-.585.117c-.27 0-.451-.05-.586-.116a1.3 1.3 0 0 1-.412-.342.751.751 0 0 0-1.136.98c.234.271.518.524.884.705.37.183.783.273 1.25.273.468 0 .881-.09 1.25-.273a2.8 2.8 0 0 0 .884-.706.75.75 0 0 0-.078-1.057M5.5 14.65a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M17.658 14.48a.645.645 0 0 1 .926 0l2.349 2.426A.645.645 0 0 1 20.47 18h-1.635v.407A3.593 3.593 0 0 1 15.243 22a.75.75 0 0 1 0-1.5 2.093 2.093 0 0 0 2.092-2.092V18h-1.563a.645.645 0 0 1-.463-1.094z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12.61 3.611a5.5 5.5 0 1 1 7.78 7.779 5.5 5.5 0 0 1-7.78-7.779m5.946 4.948a.75.75 0 0 0-1.058.078 1.3 1.3 0 0 1-.413.342 1.3 1.3 0 0 1-.585.116c-.27 0-.451-.05-.585-.116a1.3 1.3 0 0 1-.413-.342.751.751 0 0 0-1.136.98c.234.271.518.524.884.705.37.183.783.273 1.25.273.468 0 .881-.09 1.25-.273.367-.18.65-.434.884-.706a.75.75 0 0 0-.078-1.057M14.5 5.65a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M8.754 2a.75.75 0 0 1 0 1.5 2.093 2.093 0 0 0-2.092 2.093V6H8.22c.57 0 .86.684.463 1.094L6.334 9.52a.645.645 0 0 1-.926 0L3.059 7.094A.645.645 0 0 1 3.522 6h1.64v-.407A3.593 3.593 0 0 1 8.754 2"
      fill="currentColor"
    />
  </svg>
)
export const IconCharacterReplaceSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCharacterreplace)
export default IconCharacterReplaceSolid
