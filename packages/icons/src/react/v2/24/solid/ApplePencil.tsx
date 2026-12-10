import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgApplePencil = (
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
      d="M3 6.45A3.45 3.45 0 0 1 6.45 3h11.1A3.45 3.45 0 0 1 21 6.45v11.1A3.45 3.45 0 0 1 17.55 21h-1.096q.046-.257.046-.527v-7.612a3 3 0 0 0-.27-1.242l-1.51-3.323-.878-2.075a2 2 0 0 0-3.69.012l-.856 2.064-.802 1.736-.723 1.582a3 3 0 0 0-.271 1.247v7.611q0 .27.046.527H6.45A3.45 3.45 0 0 1 3 17.55z"
      fill="currentColor"
    />
    <path
      d="M13.75 12.861v8.612a.75.75 0 1 0 1.5 0v-8.612c0-.25-.053-.497-.157-.724l-1.518-3.338-.884-2.091a.75.75 0 0 0-1.384.004L10.441 8.8l-.812 1.759-.002.002-.719 1.575a1.75 1.75 0 0 0-.158.727v8.611a.75.75 0 1 0 1.5 0v-8.611a.3.3 0 0 1 .023-.104l.717-1.571.002-.003.616-1.334h.797l1.323 2.908a.3.3 0 0 1 .022.103"
      fill="currentColor"
    />
  </svg>
)
export const IconApplePencilSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgApplePencil)
export default IconApplePencilSolid
