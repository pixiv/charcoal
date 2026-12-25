import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCloudexclamation = (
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
      d="m6.629 19.056-.054-.002h-.044A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.415 5.415 0 0 1 3.7 7.062l-1.174-2.031c-1.11-1.923-3.891-1.924-5.003-.002l-3.248 5.615z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M19.208 14.193a1.394 1.394 0 0 0-2.409 0l-3.612 6.24c-.532.92.136 2.067 1.204 2.067h7.218c1.068 0 1.736-1.147 1.205-2.067zm-.708 2.004a.5.5 0 1 0-1 0v2.4a.5.5 0 1 0 1 0zm-.425 5.103a.64.64 0 0 0 .625-.65c0-.359-.28-.65-.625-.65h-.05a.64.64 0 0 0-.625.65c0 .359.28.65.625.65z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCloudExclamationSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloudexclamation)
export default IconCloudExclamationSolid
