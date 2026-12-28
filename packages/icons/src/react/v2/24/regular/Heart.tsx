import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgHeart = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M7.723 3.791c1.537-.136 3.09.434 4.277 1.682 1.187-1.248 2.74-1.818 4.278-1.682 1.676.15 3.247 1.132 4.246 2.81 1.61 2.71 1.198 6.407-1.02 8.555l-5.142 4.98-.366.346a2.916 2.916 0 0 1-3.992 0l-.38-.36-5.128-4.966c-2.219-2.148-2.63-5.845-1.02-8.554.999-1.68 2.57-2.661 4.247-2.81m3.19 2.716c-.883-.93-1.993-1.318-3.057-1.223-1.162.104-2.32.787-3.09 2.083-1.277 2.148-.917 5.074.773 6.71l5.126 4.964.37.35a1.417 1.417 0 0 0 1.93 0l.364-.344 5.132-4.97c1.69-1.636 2.05-4.562.773-6.71-.77-1.296-1.928-1.98-3.09-2.083-1.064-.094-2.173.293-3.057 1.222a1.5 1.5 0 0 1-2.174 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconHeart: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgHeart)
export default IconHeart
