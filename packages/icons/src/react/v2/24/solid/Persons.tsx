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
      d="M15.75 2.741a2.958 2.958 0 1 1 4.183 4.184 2.958 2.958 0 0 1-4.184-4.184M2.25 18.603a5.16 5.16 0 0 1 5.162-5.163h1.306a5.16 5.16 0 0 1 5.162 5.163 2.647 2.647 0 0 1-2.647 2.647H4.897a2.647 2.647 0 0 1-2.647-2.647M5.655 6.646a3.4 3.4 0 1 1 4.808 4.808 3.4 3.4 0 0 1-4.808-4.808m7.22 6.148a4.427 4.427 0 0 1 4.427-4.427h1.088a4.427 4.427 0 0 1 4.427 4.427 2.33 2.33 0 0 1-2.332 2.331h-5.279a2.33 2.33 0 0 1-2.331-2.331"
      fill="currentColor"
    />
  </svg>
)
export const IconPersonsSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgPersons)
export default IconPersonsSolid
