import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTap1Finger = (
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
      d="M11.005 1.75a7.275 7.275 0 0 0-7.027 5.392.75.75 0 1 0 1.45.388 5.775 5.775 0 0 1 11.155 0 .75.75 0 1 0 1.45-.388 7.275 7.275 0 0 0-7.028-5.392"
      fill="currentColor"
    />
    <path
      d="M11.005 4.254a4.64 4.64 0 0 0-4.484 3.44.75.75 0 0 0 1.449.389 3.142 3.142 0 0 1 6.07 0 .75.75 0 0 0 1.45-.388 4.64 4.64 0 0 0-4.485-3.441"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M11.114 6.873a2.093 2.093 0 0 0-2.093 2.093v4.097l-1.057.743a3.285 3.285 0 0 0-.584 4.852l1.467 1.676a5.98 5.98 0 0 0 4.498 2.04h.739a5.24 5.24 0 0 0 5.24-5.238l.006-2.02a3.92 3.92 0 0 0-2.092-3.477c-.422-.223-.841-.442-1.147-.602l-.305-.16c-.297-.156-.611-.322-.902-.462-.375-.18-.812-.37-1.193-.426l-.484-.072v-.951a2.093 2.093 0 0 0-2.093-2.093m-2.288 8.16.2-.14a.75.75 0 0 0 1.495-.09V8.967a.593.593 0 1 1 1.186 0v2.736a.75.75 0 0 0 1.5 0v-.268l.268.04c.127.018.377.109.759.293.264.127.54.273.83.425q.164.088.334.175c.303.158.72.377 1.142.6a2.42 2.42 0 0 1 1.29 2.145l-.006 2.02.75.002h-.75a3.74 3.74 0 0 1-3.74 3.74h-.739a4.48 4.48 0 0 1-3.37-1.528L8.51 17.67a1.785 1.785 0 0 1 .317-2.637"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTap1Finger: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTap1Finger)
export default IconTap1Finger
