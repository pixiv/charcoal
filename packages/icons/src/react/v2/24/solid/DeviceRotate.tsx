import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDevicerotate = (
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
      d="m15.252 2.82-1.88 1.82a.5.5 0 0 0 0 .72l1.88 1.82a.5.5 0 0 0 .848-.36V5.752a2.25 2.25 0 0 1 2.15 2.246V8h-1.07a.5.5 0 0 0-.36.848l1.82 1.88a.5.5 0 0 0 .72 0l1.82-1.88A.5.5 0 0 0 20.82 8h-1.07v-.003a3.75 3.75 0 0 0-3.65-3.746V3.18a.5.5 0 0 0-.848-.36"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M3 5.75A2.75 2.75 0 0 1 5.75 3h3.504a2.75 2.75 0 0 1 2.75 2.75v7.5A2.75 2.75 0 0 1 9.255 16H5.75A2.75 2.75 0 0 1 3 13.25zm4.5 5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M8 17.5h1.254a4.25 4.25 0 0 0 4.25-4.25V12h4.746A2.75 2.75 0 0 1 21 14.75v3.5A2.75 2.75 0 0 1 18.25 21h-7.5A2.75 2.75 0 0 1 8 18.25z"
      fill="currentColor"
    />
  </svg>
)
export const IconDeviceRotateSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDevicerotate)
export default IconDeviceRotateSolid
