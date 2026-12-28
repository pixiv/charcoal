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
      d="M6.661 5.592c0-1.155.937-2.092 2.093-2.092a.75.75 0 0 0 0-1.5A3.59 3.59 0 0 0 5.16 5.592V6H3.522c-.57 0-.86.684-.463 1.094L5.407 9.52a.645.645 0 0 0 .928 0l2.348-2.427A.645.645 0 0 0 8.22 6H6.66zM17.335 18h-1.563a.645.645 0 0 1-.463-1.094l2.348-2.427a.645.645 0 0 1 .928 0l2.348 2.427A.645.645 0 0 1 20.47 18h-1.635v.407A3.59 3.59 0 0 1 15.242 22a.75.75 0 0 1 0-1.5 2.09 2.09 0 0 0 2.093-2.093zm-1.833-9.613a.75.75 0 0 0-1.136.979c.234.272.517.525.884.707.37.182.782.271 1.25.271s.881-.089 1.25-.271c.367-.182.65-.435.884-.707a.75.75 0 1 0-1.136-.98 1.3 1.3 0 0 1-.413.342 1.3 1.3 0 0 1-.585.117c-.27 0-.45-.05-.585-.117a1.3 1.3 0 0 1-.413-.341m.39-1.737a1 1 0 1 1-2 0 1 1 0 0 1 2 0m2.216 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M20.389 3.61a5.5 5.5 0 1 0-7.778 7.779 5.5 5.5 0 0 0 7.778-7.778m-6.717 1.062a4 4 0 1 1 5.656 5.657 4 4 0 0 1-5.656-5.657"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M5.444 17.308a.75.75 0 0 1 1.058.079c.144.168.275.273.413.341.134.067.315.116.585.116s.45-.05.585-.116a1.3 1.3 0 0 0 .413-.341.75.75 0 1 1 1.137.979 2.8 2.8 0 0 1-.885.707c-.369.182-.782.271-1.25.271s-.88-.089-1.25-.271a2.8 2.8 0 0 1-.884-.707.75.75 0 0 1 .078-1.058m.448-.658a1 1 0 1 0 0-2 1 1 0 0 0 0 2m4.216-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M3.61 12.61a5.5 5.5 0 1 1 7.779 7.779 5.5 5.5 0 0 1-7.778-7.778m6.718 1.062a4 4 0 1 0-5.656 5.657 4 4 0 0 0 5.656-5.657"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCharacterReplace: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCharacterreplace)
export default IconCharacterReplace
