import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFilerestore = (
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
      d="M5.5 5.75A2.25 2.25 0 0 1 7.75 3.5h3.5v3.75A3.75 3.75 0 0 0 15 11h3.5v1.65a5.6 5.6 0 0 1 1.5.344V10.43a3.75 3.75 0 0 0-1.079-2.632l-4.612-4.68A3.75 3.75 0 0 0 11.64 2H7.75A3.75 3.75 0 0 0 4 5.75v12.5A3.75 3.75 0 0 0 7.75 22h6.12a5.6 5.6 0 0 1-.981-1.5H7.75a2.25 2.25 0 0 1-2.25-2.25zM18.299 9.5a2.3 2.3 0 0 0-.446-.65L13.24 4.17a2.3 2.3 0 0 0-.49-.376V7.25A2.25 2.25 0 0 0 15 9.5z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M14.776 13.501c.372 0 .675.302.675.675v.626a4.274 4.274 0 1 1-1.583 4.493.675.675 0 0 1 1.306-.336 2.925 2.925 0 0 0 5.756-.731 2.924 2.924 0 0 0-4.62-2.382h.797a.675.675 0 0 1 0 1.35h-2.331a.675.675 0 0 1-.675-.675v-2.345c0-.373.302-.675.675-.675"
      fill="currentColor"
    />
  </svg>
)
export const IconFileRestore: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFilerestore)
export default IconFileRestore
