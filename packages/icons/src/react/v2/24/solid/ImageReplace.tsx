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
      d="M8.766 4a2.09 2.09 0 0 0-2.092 2.092v1.389l.88-.881a.75.75 0 0 1 1.061 1.06l-2.16 2.162a.75.75 0 0 1-1.062 0L3.233 7.66a.75.75 0 0 1 1.06-1.06l.88.88V6.093A3.59 3.59 0 0 1 8.767 2.5a.75.75 0 0 1 0 1.5m8.783 10.19a.75.75 0 0 1 1.061 0l2.162 2.162a.75.75 0 0 1-1.061 1.06l-.881-.88v1.388a3.59 3.59 0 0 1-3.592 3.592.75.75 0 0 1 0-1.5 2.09 2.09 0 0 0 2.092-2.092v-1.388l-.881.88a.75.75 0 0 1-1.06-1.06z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M3 12.75c0-.966.784-1.75 1.75-1.75h6.5c.966 0 1.75.784 1.75 1.75v6.5c0 .435-.159.832-.42 1.138l-4.027-4.026a2.49 2.49 0 0 0-3.52 0L3 18.395zm7 2.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M7.492 17.423 11.07 21H4.75a1.75 1.75 0 0 1-1.455-.778l2.799-2.799a.99.99 0 0 1 1.398 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M11 4.75c0-.966.784-1.75 1.75-1.75h6.5c.966 0 1.75.784 1.75 1.75v6.5c0 .435-.159.832-.42 1.138l-4.027-4.026a2.49 2.49 0 0 0-3.52 0l-1.191 1.192a3.3 3.3 0 0 0-.592-.054H11zm6.653 2.663a.87.87 0 1 0 0-1.74.87.87 0 0 0 0 1.74"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M14.5 12.75V13h4.57l-3.578-3.577a.99.99 0 0 0-1.398 0l-.8.8A3.24 3.24 0 0 1 14.5 12.75"
      fill="currentColor"
    />
  </svg>
)
export const IconImageReplaceSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImagereplace)
export default IconImageReplaceSolid
