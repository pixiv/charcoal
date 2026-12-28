import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgContest = (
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
      d="M8.5 14.75a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0m3.5-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M3.75 2a.75.75 0 0 0-.632 1.154l3.858 6.028a7.5 7.5 0 1 0 10.049 0l3.857-6.028A.75.75 0 0 0 20.25 2h-4.873c-.39 0-.696.187-.89.348a2.3 2.3 0 0 0-.462.548l-2.021 3.29L10.009 2.9v-.002a2.2 2.2 0 0 0-.465-.55c-.193-.161-.5-.348-.89-.348zm12.064 6.29L18.88 3.5h-3.431a.8.8 0 0 0-.14.17l-.004.008-2.24 3.647a7.5 7.5 0 0 1 2.749.966m-4.874-.966L8.722 3.671a.8.8 0 0 0-.139-.171H5.121l3.065 4.79a7.5 7.5 0 0 1 2.754-.966M12 8.75a6 6 0 1 0 0 12 6 6 0 0 0 0-12"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconContest: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgContest)
export default IconContest
