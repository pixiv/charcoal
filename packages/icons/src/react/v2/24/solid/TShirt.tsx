import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTShirt = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.92 3.545c.413-.242.948-.374 1.506-.197l4.348 1.377a1.75 1.75 0 0 1 1.222 1.668v2.735a2.75 2.75 0 0 1-3.316 2.691v5.427a2.75 2.75 0 0 1-2.75 2.75H8.07a2.75 2.75 0 0 1-2.75-2.75V11.85a2.75 2.75 0 0 1-3.316-2.691V6.405A1.75 1.75 0 0 1 3.25 4.729l4.394-1.32c1.098-.33 2.016.467 2.396 1.167A2.23 2.23 0 0 0 12 5.75c.85 0 1.595-.482 1.974-1.201a2.56 2.56 0 0 1 .946-1.005"
      fill="currentColor"
    />
  </svg>
)
export const IconTShirtSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTShirt)
export default IconTShirtSolid
