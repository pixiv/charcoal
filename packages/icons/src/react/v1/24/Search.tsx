import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSearch = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M15.462 10.615q0-2.001-1.423-3.423-1.422-1.423-3.424-1.423T7.192 7.192q-1.423 1.423-1.423 3.423 0 2.002 1.423 3.424t3.423 1.422 3.424-1.422q1.422-1.422 1.422-3.424m5.538 9q0 .563-.411.974a1.33 1.33 0 0 1-.974.411q-.584 0-.973-.411l-3.71-3.7a7.4 7.4 0 0 1-4.317 1.342q-1.546 0-2.958-.6a7.6 7.6 0 0 1-2.434-1.623A7.6 7.6 0 0 1 3.6 13.574Q3 12.163 3 10.615q0-1.546.6-2.958t1.623-2.434A7.6 7.6 0 0 1 7.657 3.6Q9.069 3 10.615 3q1.548 0 2.959.6t2.434 1.623a7.6 7.6 0 0 1 1.622 2.434q.6 1.412.6 2.958a7.4 7.4 0 0 1-1.34 4.317l3.71 3.71q.4.4.4.973"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSearch24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSearch)
export default IconSearch24
