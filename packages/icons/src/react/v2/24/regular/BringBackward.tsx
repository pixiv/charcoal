import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBringbackward = (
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
      d="M11.345 3.928c.4-.254.91-.254 1.31 0L20.4 8.84a.237.237 0 0 1 0 .4l-3.52 2.233q.11.086.211.187c.307.307.507.681.6 1.075l3.513-2.228a1.737 1.737 0 0 0 0-2.933L13.459 2.66a2.72 2.72 0 0 0-2.917 0L2.797 7.573a1.737 1.737 0 0 0 0 2.933l3.513 2.228a2.24 2.24 0 0 1 .811-1.262l-3.52-2.233a.237.237 0 0 1 0-.4z"
      fill="currentColor"
    />
    <path
      d="m2.797 13.494 1.213-.77 1.4.889L3.6 14.76a.237.237 0 0 0 0 .4l7.745 4.91c.4.255.91.255 1.31 0l7.745-4.91a.237.237 0 0 0 0-.4l-1.81-1.148 1.4-.888 1.214.769a1.737 1.737 0 0 1 0 2.933l-7.745 4.912a2.72 2.72 0 0 1-2.917 0l-7.745-4.911a1.737 1.737 0 0 1 0-2.934"
      fill="currentColor"
    />
    <path
      d="M12.01 7.25a.75.75 0 0 1 .75.75v6.93l2.21-2.21a.75.75 0 0 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06l2.23 2.23V8a.75.75 0 0 1 .75-.75"
      fill="currentColor"
    />
  </svg>
)
export const IconBringBackward: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBringbackward)
export default IconBringBackward
