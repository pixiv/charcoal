import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTextRuby = (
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
      d="M10.006 2.002a.75.75 0 1 0 0 1.5h4.353q-.068.147-.165.309A3.84 3.84 0 0 1 12.96 5.09a.75.75 0 0 0 .797 1.27 5.34 5.34 0 0 0 1.725-1.781c.368-.617.6-1.288.6-1.827a.75.75 0 0 0-.75-.75z"
      fill="currentColor"
    />
    <path
      d="M12.505 4.752a.75.75 0 0 0-1.5 0c0 1.162-.61 2.118-1.387 2.617a.75.75 0 0 0 .81 1.263c1.19-.763 2.077-2.185 2.077-3.88"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M4.754 9.246a.75.75 0 1 0 0 1.5h4.104v1.757H6.505a1.75 1.75 0 0 0-1.75 1.75v2.783c0 .967.784 1.75 1.75 1.75h2.353V20.5H4.754a.75.75 0 1 0 0 1.5h14.492a.75.75 0 0 0 0-1.5h-4.104v-1.713h2.346a1.75 1.75 0 0 0 1.75-1.75v-2.783a1.75 1.75 0 0 0-1.75-1.75h-2.346v-1.757h4.104a.75.75 0 0 0 0-1.5zm5.604 3.257v-1.757h3.284v1.757zm0 1.5h3.284v3.283h-3.284zm7.13 3.283h-2.346v-3.283h2.346a.25.25 0 0 1 .25.25v2.783a.25.25 0 0 1-.25.25m-7.13 1.5h3.284V20.5h-3.284zm-1.5-4.783v3.283H6.505a.25.25 0 0 1-.25-.25v-2.783a.25.25 0 0 1 .25-.25z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTextRuby: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTextRuby)
export default IconTextRuby
