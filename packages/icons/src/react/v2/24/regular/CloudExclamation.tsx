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
      d="M11.994 6.444a5.4 5.4 0 0 0-5.32 4.48.75.75 0 0 1-.622.614 3.028 3.028 0 0 0 .558 6.015l.084.003h6.427l-.867 1.5H6.629l-.053-.002h-.045A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.415 5.415 0 0 1 3.7 7.062l-1.174-2.031-.015-.027a3.915 3.915 0 0 0-3.153-3.613.75.75 0 0 1-.526-.397 5.4 5.4 0 0 0-4.817-2.962"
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
export const IconCloudExclamation: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloudexclamation)
export default IconCloudExclamation
