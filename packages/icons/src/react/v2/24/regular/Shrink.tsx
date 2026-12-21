import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShrink = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M15.314 9.436a.75.75 0 0 1-.75-.75V3.543a.75.75 0 0 1 1.5 0v3.332l3.634-3.634a.75.75 0 1 1 1.06 1.06l-3.633 3.635h3.332a.75.75 0 1 1 0 1.5zm-5.878-.75a.75.75 0 0 1-.75.75H3.543a.75.75 0 0 1 0-1.5h3.332L3.241 4.302a.75.75 0 1 1 1.06-1.06l3.635 3.633V3.543a.75.75 0 0 1 1.5 0zm5.128 6.628a.75.75 0 0 1 .75-.75h5.143a.75.75 0 0 1 0 1.5h-3.332l3.634 3.634a.75.75 0 0 1-1.06 1.061l-3.635-3.634v3.332a.75.75 0 0 1-1.5 0zm-5.128 0a.75.75 0 0 0-.75-.75H3.543a.75.75 0 0 0 0 1.5h3.332l-3.634 3.634a.75.75 0 1 0 1.06 1.061l3.635-3.634v3.332a.75.75 0 0 0 1.5 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconShrink: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShrink)
export default IconShrink
