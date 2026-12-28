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
      d="M11.25 2v5.25A3.75 3.75 0 0 0 15 11h5v1.994a5.6 5.6 0 0 0-1.994-.365c-.592 0-1.162.092-1.698.262a2 2 0 0 0-3.533 1.285v2.344a2 2 0 0 0 .368 1.157 2 2 0 0 0-.559 1.949A5.6 5.6 0 0 0 13.87 22H7.75A3.75 3.75 0 0 1 4 18.25V5.75A3.75 3.75 0 0 1 7.75 2z"
      fill="currentColor"
    />
    <path
      d="M12.75 2.169V7.25A2.25 2.25 0 0 0 15 9.5h4.883a3.75 3.75 0 0 0-.962-1.702l-4.612-4.68a3.75 3.75 0 0 0-1.559-.95m2.026 11.333c.372 0 .675.302.675.675v.626a4.274 4.274 0 1 1-1.583 4.493.675.675 0 0 1 1.306-.336 2.925 2.925 0 0 0 5.756-.731 2.924 2.924 0 0 0-4.62-2.382h.797a.675.675 0 0 1 0 1.35h-2.331a.675.675 0 0 1-.675-.675v-2.345c0-.373.302-.675.675-.675"
      fill="currentColor"
    />
  </svg>
)
export const IconFileRestoreSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFilerestore)
export default IconFileRestoreSolid
