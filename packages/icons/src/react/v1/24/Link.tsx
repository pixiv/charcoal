import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLink = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.032 3.367a4.666 4.666 0 1 1 6.598 6.598l-4.242 4.243a4.67 4.67 0 0 1-2.163 1.226h-.037l-.193.04-.107.02-.23.034h-.113q-.075.001-.142.01l-.095.01-.2.023h-.253a5 5 0 0 1-.497-.047 5 5 0 0 1-.403-.083l-.197-.053a3 3 0 0 1-.213-.07l-.078-.029q-.068-.023-.135-.051l-.07-.03q-.07-.028-.14-.06a4.6 4.6 0 0 1-1.333-.933 1.333 1.333 0 0 1 0-1.88 1.366 1.366 0 0 1 1.873 0 2 2 0 0 0 2.826 0l1.093-1.086.027-.03 3.126-3.123a2 2 0 0 0-2.83-2.83l-2.51 2.507a.33.33 0 0 1-.362.073 5.6 5.6 0 0 0-2.13-.417h-.123a.333.333 0 0 1-.243-.57z"
      fill="currentColor"
    />
    <path
      d="M13.418 9.166q.427.27.784.63c.27.27.41.644.386 1.026-.023.32-.16.62-.386.847a1.366 1.366 0 0 1-1.873 0 2 2 0 0 0-2.827 0L5.246 15.92a2 2 0 0 0 2.83 2.83l2.516-2.52a.33.33 0 0 1 .363-.073 5.6 5.6 0 0 0 2.133.413h.134a.333.333 0 0 1 .236.57l-3.5 3.5A4.64 4.64 0 0 1 6.664 22a4.666 4.666 0 0 1-3.3-7.962l4.24-4.242a4.666 4.666 0 0 1 5.816-.63"
      fill="currentColor"
    />
  </svg>
)
export const IconLink24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLink)
export default IconLink24
