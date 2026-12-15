import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgNotificationOff = (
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
      d="M16 4a8 8 0 0 0-8 8v3.86l-1.962 6.865A1 1 0 0 0 7 24h18a1 1 0 0 0 .962-1.275L24 15.86V12a8 8 0 0 0-8-8m-6 8a6 6 0 0 1 12 0v4a1 1 0 0 0 .038.275L23.675 22H8.326l1.636-5.725A1 1 0 0 0 10 16z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path d="M12.228 25.333a4.002 4.002 0 0 0 7.544 0z" fill="currentColor" />
  </svg>
)
export const IconNotificationOff32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgNotificationOff)
export default IconNotificationOff32
