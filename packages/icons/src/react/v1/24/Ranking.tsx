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
    height={24}
    viewBox="0 0 24 24"
    width={24}
    ref={ref}
    {...props}
  >
    <path
      d="M14 6a2 2 0 0 1-1.023 1.745c.678 1.008 1.657 2.106 2.773 2.255.851.114 1.836-.317 2.644-.808a2 2 0 1 1 1.277.78l-.892 5.357A2 2 0 0 1 16.806 17H7.194a2 2 0 0 1-1.973-1.671L4.33 9.973a2 2 0 1 1 1.277-.78c.808.49 1.793.92 2.644.807 1.116-.15 2.095-1.247 2.773-2.255A2 2 0 1 1 14 6M7 18a1 1 0 1 0 0 2h10a1 1 0 1 0 0-2z"
      fill="currentColor"
    />
  </svg>
)
export const IconRanking24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRanking)
export default IconRanking24
