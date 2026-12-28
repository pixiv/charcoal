import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImagecover = (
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
      d="M14.754 18.252a.75.75 0 0 1-.69.748H7.25a1.75 1.75 0 0 1-1.75-1.75v-.246l.03.03 4.09-4.09a1.25 1.25 0 0 1 1.768 0l3.366 3.367z"
      fill="currentColor"
    />
    <path
      d="m12.448 11.884 2.306 2.306V5.752a.75.75 0 0 0-.75-.75H7.157A1.75 1.75 0 0 0 5.5 6.75v8.193l3.06-3.06a2.75 2.75 0 0 1 3.888 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M6.504 2.002a3.75 3.75 0 0 0-3.75 3.75v12.5a3.75 3.75 0 0 0 3.75 3.75h7.5a3.75 3.75 0 0 0 3.75-3.75v-12.5a3.75 3.75 0 0 0-3.75-3.75zm-2.25 3.75a2.25 2.25 0 0 1 2.25-2.25h7.5a2.25 2.25 0 0 1 2.25 2.25v12.5a2.25 2.25 0 0 1-2.25 2.25h-7.5a2.25 2.25 0 0 1-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M19.5 19h-.299q.053-.366.053-.748v-12.5A5 5 0 0 0 19.2 5h.3c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 19.5 19"
      fill="currentColor"
    />
  </svg>
)
export const IconImageCoverSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImagecover)
export default IconImageCoverSolid
