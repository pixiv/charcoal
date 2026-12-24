import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSync = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M17.923 2.04a.75.75 0 0 0-.664.827l.234 2.267a8.7 8.7 0 0 0-5.514-1.96c-3.7 0-6.859 2.302-8.162 5.553a.75.75 0 0 0 1.393.558c1.085-2.708 3.71-4.61 6.769-4.61a7.23 7.23 0 0 1 4.855 1.868l-2.795.199a.75.75 0 0 0-.69.805.75.75 0 0 0 .798.698l4.363-.31a.74.74 0 0 0 .518-.267.76.76 0 0 0 .17-.562l-.455-4.393a.75.75 0 0 0-.82-.672M6.036 21.954a.75.75 0 0 0 .664-.827l-.234-2.267a8.7 8.7 0 0 0 5.514 1.96c3.7 0 6.859-2.301 8.162-5.552a.75.75 0 0 0-1.393-.558c-1.085 2.708-3.71 4.61-6.769 4.61a7.23 7.23 0 0 1-4.855-1.869l2.795-.198a.75.75 0 0 0 .69-.805.75.75 0 0 0-.798-.699l-4.363.31a.74.74 0 0 0-.518.267.76.76 0 0 0-.17.562l.455 4.393a.75.75 0 0 0 .82.673"
      fill="currentColor"
    />
  </svg>
)
export const IconSync: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSync)
export default IconSync
