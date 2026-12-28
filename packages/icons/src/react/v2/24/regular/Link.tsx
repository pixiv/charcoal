import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLink = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M20.031 4.043a4.925 4.925 0 0 0-6.965 0l-2.77 2.77a.75.75 0 0 0 1.061 1.06l2.77-2.77a3.425 3.425 0 1 1 4.844 4.844l-2.297 2.297a3.89 3.89 0 0 1-5.5 0 .75.75 0 0 0-1.06 1.06 5.39 5.39 0 0 0 7.621 0l2.296-2.296a4.925 4.925 0 0 0 0-6.965"
      fill="currentColor"
    />
    <path
      d="M4.046 20.028a4.925 4.925 0 0 0 6.965 0l2.77-2.77a.75.75 0 1 0-1.061-1.06l-2.77 2.77a3.425 3.425 0 0 1-4.843-4.844l2.296-2.296a3.89 3.89 0 0 1 5.5 0 .75.75 0 1 0 1.06-1.06 5.39 5.39 0 0 0-7.62 0l-2.297 2.295a4.925 4.925 0 0 0 0 6.965"
      fill="currentColor"
    />
  </svg>
)
export const IconLink: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLink)
export default IconLink
