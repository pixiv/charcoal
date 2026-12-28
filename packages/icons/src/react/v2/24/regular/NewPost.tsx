import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgNewPost = (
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
      clipRule="evenodd"
      d="M16.963 2.685c-.345-.875-1.582-.875-1.927 0l-1.23 3.12-3.122 1.232c-.874.344-.874 1.582 0 1.927l3.121 1.23 1.231 3.122c.345.874 1.582.874 1.927 0l1.231-3.122 3.121-1.23c.875-.345.874-1.583 0-1.927l-3.12-1.231zm-1.836 3.859L16 4.33l.873 2.214c.105.266.316.478.583.583L19.67 8l-2.214.873a1.04 1.04 0 0 0-.583.584L16 11.67l-.873-2.213a1.04 1.04 0 0 0-.584-.584L12.33 8l2.213-.873a1.04 1.04 0 0 0 .584-.583"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M6.75 4h6.155l-.256.65-2.158.85H6.75A2.25 2.25 0 0 0 4.5 7.75v10A2.25 2.25 0 0 0 6.75 20h9.5a2.25 2.25 0 0 0 2.25-2.25v-4.243l.85-2.156.65-.256v6.655a3.75 3.75 0 0 1-3.75 3.75h-9.5A3.75 3.75 0 0 1 3 17.75v-10A3.75 3.75 0 0 1 6.75 4"
      fill="currentColor"
    />
    <path
      d="M6.25 13a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1-.75-.75M7 16.25a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconNewPost: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgNewPost)
export default IconNewPost
