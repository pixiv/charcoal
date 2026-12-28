import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgReadVertical = (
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
      d="M5 9a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zm4-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M16.707 22.707a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 1.414-1.414L15 19.586V10a1 1 0 1 1 2 0v9.586l2.293-2.293a1 1 0 0 1 1.414 1.414z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconReadVertical32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgReadVertical)
export default IconReadVertical32
