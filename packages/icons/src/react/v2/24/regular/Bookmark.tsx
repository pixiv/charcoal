import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBookmark = (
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
      d="M4 6.5a3.75 3.75 0 0 1 3.75-3.75h8.5A3.75 3.75 0 0 1 20 6.5v11.884c0 2.295-2.645 3.58-4.45 2.161l-3.395-2.67a.25.25 0 0 0-.31 0l-3.395 2.67C6.645 21.964 4 20.68 4 18.384zm3.75-2.25A2.25 2.25 0 0 0 5.5 6.5v11.884c0 1.043 1.202 1.627 2.023.982l3.395-2.67a1.75 1.75 0 0 1 2.164 0l3.395 2.67c.82.645 2.023.06 2.023-.982V6.5a2.25 2.25 0 0 0-2.25-2.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBookmark: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBookmark)
export default IconBookmark
