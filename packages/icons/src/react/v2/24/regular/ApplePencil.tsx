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
      d="M3 6.75A3.75 3.75 0 0 1 6.75 3h10.5A3.75 3.75 0 0 1 21 6.75v10.5A3.75 3.75 0 0 1 17.25 21h-.796q.046-.257.046-.527V19.5h.75a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25h.75v.973q0 .27.046.527H6.75A3.75 3.75 0 0 1 3 17.25z"
      fill="currentColor"
    />
    <path
      d="M13.75 12.861v8.612a.75.75 0 1 0 1.5 0v-8.612c0-.25-.053-.497-.157-.724l-1.518-3.338-.884-2.091a.75.75 0 0 0-1.384.004L10.441 8.8l-.812 1.759-.002.002-.719 1.575a1.75 1.75 0 0 0-.158.727v8.611a.75.75 0 1 0 1.5 0v-8.611a.3.3 0 0 1 .023-.104l.717-1.571.002-.003.616-1.334h.797l1.323 2.908a.3.3 0 0 1 .022.103"
      fill="currentColor"
    />
  </svg>
)
export const IconApplePencil: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgApplePencil)
export default IconApplePencil
