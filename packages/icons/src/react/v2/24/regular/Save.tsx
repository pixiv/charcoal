import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSave = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.75 20.998A3.75 3.75 0 0 1 3 17.248V6.752a3.75 3.75 0 0 1 3.75-3.75h8.922c.729 0 1.428.29 1.944.805l2.579 2.579A2.75 2.75 0 0 1 21 8.33v8.918a3.75 3.75 0 0 1-3.75 3.75zM4.5 6.752a2.25 2.25 0 0 1 2.25-2.25V6A2.75 2.75 0 0 0 9.5 8.75H12A2.75 2.75 0 0 0 14.75 6V4.502h.922c.331 0 .649.132.883.366l2.579 2.579c.234.234.366.552.366.883v8.918a2.25 2.25 0 0 1-1.75 2.194V15.75A2.75 2.75 0 0 0 15 13H9.5a2.75 2.75 0 0 0-2.75 2.75v3.748a2.25 2.25 0 0 1-2.25-2.25zm3.75 12.746V15.75c0-.69.56-1.25 1.25-1.25H15c.69 0 1.25.56 1.25 1.25v3.748zm5-14.996h-5V6c0 .69.56 1.25 1.25 1.25H12c.69 0 1.25-.56 1.25-1.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconSave: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSave)
export default IconSave
