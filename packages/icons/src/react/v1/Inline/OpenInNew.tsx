import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgOpenInNew = (
  props: SVGProps<SVGSVGElement>,
  ref: Ref<SVGSVGElement>,
) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    height={12}
    viewBox="0 0 12 12"
    width={12}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M2.667 0A2.667 2.667 0 0 0 0 2.667v6.667A2.667 2.667 0 0 0 2.667 12h6.667A2.667 2.667 0 0 0 12 9.333V6.655a.762.762 0 1 0-1.524 0v2.619c0 .664-.538 1.202-1.202 1.202H2.726a1.2 1.2 0 0 1-1.202-1.202V2.726c0-.664.538-1.202 1.202-1.202h2.62a.762.762 0 0 0 0-1.524zM12 4v.036a.762.762 0 1 1-1.524 0V2.6L4.902 8.176a.762.762 0 1 1-1.078-1.078L9.4 1.524H7.964a.762.762 0 0 1 0-1.524h3.369c.368 0 .667.298.667.667z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconOpenInNewInline: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgOpenInNew)
export default IconOpenInNewInline
