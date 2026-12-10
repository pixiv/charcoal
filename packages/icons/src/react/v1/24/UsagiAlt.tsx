import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUsagiAlt = (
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
      d="M16 17.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2M14.5 6.527c0-1.211.156-2.655.9-2.655.53 0 1.1.831 1.1 2.655 0 1.833-.521 3.812-.835 4.84a7.5 7.5 0 0 0-1.165-.53zm-5 4.31a7.5 7.5 0 0 0-1.165.53C8.021 10.34 7.5 8.362 7.5 6.528c0-1.824.57-2.655 1.1-2.655.744 0 .9 1.444.9 2.655zM8 17.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2M18 6.527c0-2.922-1.275-4.152-2.6-4.152S13 3.34 13 6.527v3.946a7 7 0 0 0-1-.075c-.34 0-.672.03-1 .075V6.527c0-3.187-1.074-4.152-2.4-4.152S6 3.605 6 6.527c0 2.366.76 4.879 1.05 5.75C5.783 13.406 5 14.92 5 16.452c0 4.049 3.134 5.047 7 5.047s7-.998 7-5.047c0-1.532-.783-3.045-2.05-4.177.29-.87 1.05-3.383 1.05-5.749"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconUsagiAlt24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUsagiAlt)
export default IconUsagiAlt24
