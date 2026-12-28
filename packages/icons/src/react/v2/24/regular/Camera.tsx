import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCamera = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M7.314 13.104a4.677 4.677 0 1 1 9.355 0 4.677 4.677 0 0 1-9.355 0m4.678-3.178a3.177 3.177 0 1 0 0 6.355 3.177 3.177 0 0 0 0-6.355"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M6.713 5.296C7.275 3.886 8.651 3 10.143 3h3.713c1.493 0 2.869.885 3.43 2.296q.181.456.348.9h.612a3.75 3.75 0 0 1 3.75 3.75v7.304a3.75 3.75 0 0 1-3.75 3.75H5.754a3.75 3.75 0 0 1-3.75-3.75V9.947a3.75 3.75 0 0 1 3.75-3.75h.612q.166-.446.347-.9m3.43-.796c-.904 0-1.711.535-2.036 1.351a37 37 0 0 0-.508 1.344.75.75 0 0 1-.707.502H5.754a2.25 2.25 0 0 0-2.25 2.25v7.303a2.25 2.25 0 0 0 2.25 2.25h12.492a2.25 2.25 0 0 0 2.25-2.25V9.947a2.25 2.25 0 0 0-2.25-2.25h-1.138a.75.75 0 0 1-.707-.502 37 37 0 0 0-.508-1.344c-.325-.816-1.132-1.351-2.037-1.351z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCamera: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCamera)
export default IconCamera
