import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBreadcrumbs = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={8}
    viewBox="0 0 8 8"
    width={8}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M2.514.413A1 1 0 001 1.27v5.468a1 1 0 001.514.857l4.557-2.734a1 1 0 000-1.715L2.515.413z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBreadcrumbsInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBreadcrumbs)
export default IconBreadcrumbsInline
