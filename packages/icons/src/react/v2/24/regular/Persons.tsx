import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgPersons = (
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
      d="M15.75 2.741a2.958 2.958 0 1 1 4.183 4.184 2.958 2.958 0 0 1-4.184-4.184m3.122 1.061a1.458 1.458 0 1 0-2.062 2.062 1.458 1.458 0 0 0 2.062-2.062m-5.996 8.992a4.427 4.427 0 0 1 4.427-4.427h1.088a4.427 4.427 0 0 1 4.427 4.427 2.33 2.33 0 0 1-2.332 2.331h-5.279a2.33 2.33 0 0 1-2.331-2.331m4.427-2.927a2.927 2.927 0 0 0-2.927 2.927.83.83 0 0 0 .831.831h5.28a.83.83 0 0 0 .83-.831 2.927 2.927 0 0 0-2.926-2.927zM5.655 6.646a3.4 3.4 0 1 1 4.808 4.808 3.4 3.4 0 0 1-4.808-4.808m3.748 1.06a1.9 1.9 0 1 0-2.687 2.687 1.9 1.9 0 0 0 2.687-2.687M2.25 18.603a5.16 5.16 0 0 1 5.162-5.163h1.306a5.16 5.16 0 0 1 5.162 5.163 2.647 2.647 0 0 1-2.647 2.647H4.897a2.647 2.647 0 0 1-2.647-2.647m5.162-3.663a3.66 3.66 0 0 0-3.662 3.663c0 .633.514 1.147 1.147 1.147h6.336c.633 0 1.147-.514 1.147-1.147a3.663 3.663 0 0 0-3.662-3.663z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconPersons: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPersons)
export default IconPersons
