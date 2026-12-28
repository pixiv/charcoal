import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPan = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={32}
    viewBox="0 0 32 32"
    width={32}
    ref={ref}
    {...props}
  >
    <path
      d="m16 5.586 3.707 3.707a1 1 0 0 1-1.414 1.414L17 9.414V15h5.586l-1.293-1.293a1 1 0 1 1 1.414-1.414L26.414 16l-3.707 3.707a1 1 0 1 1-1.414-1.414L22.586 17H17v5.586l1.293-1.293a1 1 0 0 1 1.414 1.414L16 26.414l-3.707-3.707a1 1 0 0 1 1.414-1.414L15 22.586V17H9.414l1.293 1.293a1 1 0 0 1-1.414 1.414L5.586 16l3.707-3.707a1 1 0 0 1 1.414 1.414L9.414 15H15V9.414l-1.293 1.293a1 1 0 1 1-1.414-1.414z"
      fill="currentColor"
    />
  </svg>
)
export const IconPan32: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPan)
export default IconPan32
