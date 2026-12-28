import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgStrokeTaper = (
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
      d="M19.285 7.593c1.593 1.194 2.784 2.879 3.383 4.048a.75.75 0 0 1-.926 1.046c-2.212-.812-4.189-.55-5.84.92q-.345.309-.695.629c-1.29 1.178-2.655 2.423-4.447 3.157-2.288.936-4.348.334-5.958-.822-1.585-1.138-2.78-2.837-3.475-4.258a.75.75 0 0 1 .906-1.043c2.079.68 4.235.539 5.865-.911q.362-.323.723-.655c1.285-1.176 2.614-2.392 4.42-3.13 2.32-.95 4.438-.183 6.044 1.02m-.9 1.201c-1.356-1.016-2.915-1.512-4.577-.832-1.537.629-2.644 1.638-3.928 2.808q-.378.347-.785.71c-1.642 1.461-3.646 1.858-5.573 1.614.582.84 1.313 1.654 2.155 2.259 1.303.935 2.82 1.345 4.515.651 1.525-.624 2.668-1.663 3.962-2.84q.365-.333.75-.677c1.616-1.438 3.492-1.948 5.458-1.686-.533-.705-1.205-1.43-1.976-2.007"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconStrokeTaper: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgStrokeTaper)
export default IconStrokeTaper
