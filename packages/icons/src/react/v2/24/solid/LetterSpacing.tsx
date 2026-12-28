import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLetterSpacing = (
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
      d="M.504 5.5c0-.69.56-1.25 1.25-1.25H9c.69 0 1.25.56 1.25 1.25v.964a1.25 1.25 0 0 1-2.467.286H6.627v6.495h.068a1.25 1.25 0 0 1 0 2.5H4.059a1.25 1.25 0 1 1 0-2.5h.068V6.75H2.971a1.25 1.25 0 0 1-2.467-.286zm13.246 0c0-.69.56-1.25 1.25-1.25h7.246c.69 0 1.25.56 1.25 1.25v.964a1.25 1.25 0 0 1-2.467.286h-1.156v6.495h.068a1.25 1.25 0 0 1 0 2.5h-2.636a1.25 1.25 0 1 1 0-2.5h.068V6.75h-1.156a1.25 1.25 0 0 1-2.467-.286zm-11.5 13c0-.69.56-1.25 1.25-1.25h17a1.25 1.25 0 1 1 0 2.5h-17c-.69 0-1.25-.56-1.25-1.25"
      fill="currentColor"
    />
    <path
      d="m10.002 8.82-1.88 1.82a.5.5 0 0 0 0 .72l1.88 1.82a.5.5 0 0 0 .848-.36v-.57h2.3v.57a.5.5 0 0 0 .848.36l1.88-1.82a.5.5 0 0 0 0-.72l-1.88-1.82a.5.5 0 0 0-.848.36v.57h-2.3v-.57a.5.5 0 0 0-.848-.36"
      fill="currentColor"
    />
  </svg>
)
export const IconLetterSpacingSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLetterSpacing)
export default IconLetterSpacingSolid
