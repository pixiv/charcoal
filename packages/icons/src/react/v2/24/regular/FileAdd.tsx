import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFileadd = (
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
      d="M5.5 5.75A2.25 2.25 0 0 1 7.75 3.5h3.5v3.75A3.75 3.75 0 0 0 15 11h3.5v1.106c.654.148 1.2.582 1.5 1.162V10.43a3.75 3.75 0 0 0-1.079-2.632l-4.612-4.68A3.75 3.75 0 0 0 11.64 2H7.75A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h8.02a2 2 0 0 1-.02-.3v-1.2h-8a2.25 2.25 0 0 1-2.25-2.25zM18.299 9.5a2.3 2.3 0 0 0-.446-.65L13.24 4.17a2.3 2.3 0 0 0-.49-.376V7.25A2.25 2.25 0 0 0 15 9.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M18 22.45a.75.75 0 0 1-.75-.75v-2.95H14.3a.75.75 0 1 1 0-1.5h2.95V14.3a.75.75 0 0 1 1.5 0v2.95h2.95a.75.75 0 1 1 0 1.5h-2.95v2.95a.75.75 0 0 1-.75.75"
      fill="currentColor"
    />
  </svg>
)
export const IconFileAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFileadd)
export default IconFileAdd
