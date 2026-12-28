import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImagereplace = (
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
      d="M8.766 4a2.09 2.09 0 0 0-2.092 2.092v1.389l.88-.881a.75.75 0 0 1 1.061 1.06l-2.16 2.162a.75.75 0 0 1-1.062 0L3.233 7.66a.75.75 0 0 1 1.06-1.06l.88.88V6.093A3.59 3.59 0 0 1 8.767 2.5a.75.75 0 0 1 0 1.5m8.783 10.19a.75.75 0 0 1 1.061 0l2.162 2.162a.75.75 0 0 1-1.061 1.06l-.881-.88v1.388a3.59 3.59 0 0 1-3.592 3.592.75.75 0 0 1 0-1.5 2.09 2.09 0 0 0 2.092-2.092v-1.388l-.881.88a.75.75 0 0 1-1.06-1.06zm-8.148 1.473a.87.87 0 1 0 0-1.74.87.87 0 0 0 0 1.74"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M3 12.75c0-.966.784-1.75 1.75-1.75h6.5c.966 0 1.75.784 1.75 1.75v6.5A1.75 1.75 0 0 1 11.25 21h-6.5A1.75 1.75 0 0 1 3 19.25zm1.75-.25a.25.25 0 0 0-.25.25v4.146l.534-.534a2.49 2.49 0 0 1 3.52 0l2.94 2.94a.3.3 0 0 0 .006-.052v-6.5a.25.25 0 0 0-.25-.25zm-.25 6.75v-.232l1.595-1.595a.99.99 0 0 1 1.398 0L9.57 19.5H4.75a.25.25 0 0 1-.25-.25"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M17.402 7.663a.87.87 0 1 0 0-1.74.87.87 0 0 0 0 1.74"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M11 4.75c0-.966.784-1.75 1.75-1.75h6.5c.966 0 1.75.784 1.75 1.75v6.5A1.75 1.75 0 0 1 19.25 13H14.5v-.25a3.2 3.2 0 0 0-.25-1.25h3.32l-2.077-2.077a.99.99 0 0 0-1.399 0l-.8.8A3.24 3.24 0 0 0 11.25 9.5H11zm1.75-.25a.25.25 0 0 0-.25.25v4.146l.534-.533a2.49 2.49 0 0 1 3.52 0l2.94 2.94a.3.3 0 0 0 .006-.053v-6.5a.25.25 0 0 0-.25-.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImageReplace: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImagereplace)
export default IconImageReplace
