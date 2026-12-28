import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFlame = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.897 3.665a.956.956 0 0 0-1.794 0L9.807 7.17a5.04 5.04 0 0 1-2.63 2.835l-2.452 1.124a.956.956 0 0 0 0 1.738l2.452 1.124a5.04 5.04 0 0 1 2.63 2.835l1.296 3.504a.956.956 0 0 0 1.794 0l1.296-3.504a5.04 5.04 0 0 1 2.63-2.835l2.452-1.124a.956.956 0 0 0 0-1.738l-2.452-1.124a5.04 5.04 0 0 1-2.63-2.835zm-9.22 1.169a.825.825 0 0 0-.997 1.315l.952.72a.825.825 0 0 0 .996-1.314zM21.32 6.149a.825.825 0 1 0-.997-1.315l-.952.72a.825.825 0 0 0 .997 1.316zM1.5 11.138a.825.825 0 0 0 0 1.65h.693a.825.825 0 1 0 0-1.65zm20.307 0a.825.825 0 1 0 0 1.65h.693a.825.825 0 1 0 0-1.65zM4.628 19.015a.825.825 0 1 0-.996-1.315l-.761.577a.825.825 0 0 0 .996 1.315zm15.74-1.315a.825.825 0 1 0-.997 1.315l.761.577a.825.825 0 1 0 .997-1.315z"
      fill="currentColor"
    />
  </svg>
)
export const IconFlameSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFlame)
export default IconFlameSolid
