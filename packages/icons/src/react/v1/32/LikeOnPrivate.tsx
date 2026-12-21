import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLikeOnPrivate = (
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
      d="M28 12.5a7 7 0 0 0-7-7c-1.83 0-3.621.914-5 2.328C14.621 6.414 12.83 5.5 11 5.5a7 7 0 0 0-7 7c0 5.77 3.702 10.652 10.78 14.61a2.5 2.5 0 0 0 2.22.11V24c0-1.489.814-2.788 2.02-3.477a5.5 5.5 0 0 1 8.397-4.186Q28 14.489 28 12.5"
      fill="currentColor"
    />
    <path
      d="M24.5 19.5A1.5 1.5 0 0 0 23 21v1h3v-1a1.5 1.5 0 0 0-1.5-1.5"
      fill="#fff"
    />
    <path
      clipRule="evenodd"
      d="M32 24a4 4 0 0 0-2.02-3.477 5.5 5.5 0 0 0-10.96 0A4 4 0 0 0 17 24v4a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4zm-2 0a2 2 0 0 0-2-2v-1a3.5 3.5 0 1 0-7 0v1a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2z"
      fill="#fff"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M28 22a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2v-1a3.5 3.5 0 1 1 7 0zm-5-1a1.5 1.5 0 0 1 3 0v1h-3z"
      fill="#1f1f1f"
      fillRule="evenodd"
    />
  </svg>
)
export const IconLikeOnPrivate32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLikeOnPrivate)
export default IconLikeOnPrivate32
