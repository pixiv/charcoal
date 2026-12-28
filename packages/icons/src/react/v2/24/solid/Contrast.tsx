import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgContrast = (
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
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m.58 1.52 7.9 7.9a8.5 8.5 0 0 0-7.9-7.9m-1.44.68 9.239 9.24a8.4 8.4 0 0 1-.69 2.188l-8.55-8.55zm7.762 12.763L11.139 9.2v2.879l6.384 6.383c.517-.443.98-.946 1.379-1.5m-7.763.116V14.2l5.144 5.144a8.5 8.5 0 0 1-2.025.853zm0 2.121v1.257a8.6 8.6 0 0 0 1.29.032z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconContrastSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgContrast)
export default IconContrastSolid
