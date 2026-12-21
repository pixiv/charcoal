import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRanking = (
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
      d="M9.4 3.8a1.4 1.4 0 0 1-.716 1.222c.475.705 1.16 1.474 1.941 1.578.596.08 1.286-.222 1.85-.565a1.4 1.4 0 1 1 .894.547l-.624 3.748a1.4 1.4 0 0 1-1.381 1.17H4.636a1.4 1.4 0 0 1-1.381-1.17L2.63 6.581a1.4 1.4 0 1 1 .894-.547c.565.344 1.255.646 1.851.566.781-.104 1.466-.873 1.94-1.578A1.4 1.4 0 1 1 9.4 3.8m-4.9 8.4a.7.7 0 1 0 0 1.4h7a.7.7 0 1 0 0-1.4z"
      fill="currentColor"
    />
  </svg>
)
export const IconRanking16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRanking)
export default IconRanking16
