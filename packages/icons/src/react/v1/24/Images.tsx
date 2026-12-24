import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgImages = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M2 5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3a3 3 0 0 0-2.79 1.895L9 10.5 6 9l-2 .993V13h6v2H4a2 2 0 0 1-2-2zm7.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M13 21a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2zm0-5.007L15 15l3 1.5 2-1V19h-7zM18.5 11a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconImages24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgImages)
export default IconImages24
