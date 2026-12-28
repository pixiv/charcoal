import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgNovelViewerSettings = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="m6.001 21-1.575 3.876a1 1 0 0 1-1.852-.752l6.5-16c.337-.832 1.515-.832 1.853 0l6.5 16a1 1 0 1 1-1.853.752L13.999 21zM27 15.5v.141a5.75 5.75 0 1 0 0 8.718v.141a1 1 0 1 0 2 0v-9a1 1 0 1 0-2 0m0 4.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0m-13.814-1H6.814L10 11.157z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconNovelViewerSettings32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgNovelViewerSettings)
export default IconNovelViewerSettings32
