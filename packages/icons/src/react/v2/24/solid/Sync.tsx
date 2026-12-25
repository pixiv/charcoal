import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSync = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M17.443 2.198a1.25 1.25 0 0 0-1.108 1.378l.094.903a8.63 8.63 0 0 0-4.449-1.228c-3.67 0-6.801 2.284-8.092 5.503a1.25 1.25 0 1 0 2.32.93c.928-2.314 3.17-3.933 5.772-3.933 1.056 0 2.052.266 2.924.736l-1.05.075a1.25 1.25 0 0 0-1.151 1.341 1.25 1.25 0 0 0 1.33 1.165l4.051-.288c.337-.024.648-.185.865-.445s.318-.599.283-.937l-.422-4.08a1.25 1.25 0 0 0-1.367-1.12M6.52 21.796a1.25 1.25 0 0 0 1.107-1.378l-.093-.903a8.63 8.63 0 0 0 4.448 1.228c3.671 0 6.802-2.284 8.092-5.503a1.25 1.25 0 1 0-2.32-.93c-.928 2.314-3.169 3.933-5.772 3.933a6.14 6.14 0 0 1-2.924-.737l1.05-.074a1.25 1.25 0 0 0 1.151-1.341 1.25 1.25 0 0 0-1.33-1.165l-4.051.288a1.24 1.24 0 0 0-.864.445 1.26 1.26 0 0 0-.284.937l.423 4.079a1.25 1.25 0 0 0 1.366 1.12"
      fill="currentColor"
    />
  </svg>
)
export const IconSyncSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSync)
export default IconSyncSolid
