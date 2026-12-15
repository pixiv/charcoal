import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgClick = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M11.193 1.688a.75.75 0 0 1 .75.75v2.158a.75.75 0 0 1-1.5 0V2.438a.75.75 0 0 1 .75-.75M4.53 3.47a.75.75 0 0 0-1.06 1.06l1.526 1.527a.75.75 0 0 0 1.06-1.06zm-2.28 7.161a.75.75 0 0 0 0 1.5h2.159a.75.75 0 1 0 0-1.5z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M9.046 6.656A1.917 1.917 0 0 0 6.74 8.963l2.501 10.6c.384 1.626 2.518 2.018 3.454.634l1.474-2.18 2.653 2.653a1.833 1.833 0 0 0 2.592 0l1.34-1.34a1.833 1.833 0 0 0 0-2.591L18.1 14.086l2.18-1.474c1.384-.936.992-3.07-.633-3.454zm-.847 1.962a.417.417 0 0 1 .502-.502l10.601 2.502a.417.417 0 0 1 .138.751l-2.933 1.983a.75.75 0 0 0-.11 1.152l3.296 3.295c.13.13.13.34 0 .47l-1.34 1.34c-.13.13-.34.13-.47 0l-3.296-3.295a.75.75 0 0 0-1.151.11l-1.983 2.933a.417.417 0 0 1-.752-.138z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconClick: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgClick)
export default IconClick
