import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSpeaker = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      d="M7 5.875H5a1 1 0 0 0-1 1v2.25a1 1 0 0 0 1 1h2.063l3.086 3.037a.5.5 0 0 0 .851-.356V3.18a.5.5 0 0 0-.848-.359z"
      fill="currentColor"
    />
  </svg>
)
export const IconSpeaker16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSpeaker)
export default IconSpeaker16
