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
      d="M17.75 20.965A3.75 3.75 0 0 0 21 17.248V8.997a3.75 3.75 0 0 0-1.102-2.655l-2.25-2.245a3.75 3.75 0 0 0-2.649-1.095h-.249V6A2.75 2.75 0 0 1 12 8.75H9.5A2.75 2.75 0 0 1 6.75 6V3.002A3.75 3.75 0 0 0 3 6.752v10.496a3.75 3.75 0 0 0 3.75 3.75V15.75A2.75 2.75 0 0 1 9.5 13H15a2.75 2.75 0 0 1 2.75 2.75z"
      fill="currentColor"
    />
    <path
      d="M8.25 20.998h8V15.75c0-.69-.56-1.25-1.25-1.25H9.5c-.69 0-1.25.56-1.25 1.25zm0-17.996V6c0 .69.56 1.25 1.25 1.25H12c.69 0 1.25-.56 1.25-1.25V3.002z"
      fill="currentColor"
    />
  </svg>
)
export const IconSaveSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSave)
export default IconSaveSolid
