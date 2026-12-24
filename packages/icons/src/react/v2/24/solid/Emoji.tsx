import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgEmoji = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m-3.75 9.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5m.358 2.4a.75.75 0 0 0-1.072 1.05A6.23 6.23 0 0 0 12 16.825c1.748 0 3.33-.719 4.463-1.875a.75.75 0 0 0-1.071-1.05A4.73 4.73 0 0 1 12 15.325 4.73 4.73 0 0 1 8.608 13.9M17 10.25a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconEmojiSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEmoji)
export default IconEmojiSolid
