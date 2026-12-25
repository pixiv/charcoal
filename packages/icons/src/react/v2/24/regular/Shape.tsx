import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgShape = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M10.763 2.54a1.75 1.75 0 0 1 2.475 0l1.822 1.823a.25.25 0 0 0 .176.073h2.578c.966 0 1.75.784 1.75 1.75v2.577c0 .067.026.13.073.177l1.822 1.822a1.75 1.75 0 0 1 0 2.475l-1.822 1.822a.25.25 0 0 0-.073.177v2.577a1.75 1.75 0 0 1-1.75 1.75h-2.578a.25.25 0 0 0-.176.073l-1.822 1.823a1.75 1.75 0 0 1-2.475 0L8.94 19.636a.25.25 0 0 0-.176-.073H6.187a1.75 1.75 0 0 1-1.75-1.75v-2.577a.25.25 0 0 0-.074-.177l-1.822-1.822a1.75 1.75 0 0 1 0-2.475L4.363 8.94a.25.25 0 0 0 .074-.177V6.186c0-.966.783-1.75 1.75-1.75h2.577a.25.25 0 0 0 .176-.073zm1.414 1.062a.25.25 0 0 0-.354 0l-1.822 1.822a1.75 1.75 0 0 1-1.237.512H6.187a.25.25 0 0 0-.25.25v2.577c0 .464-.185.91-.513 1.238l-1.822 1.822a.25.25 0 0 0 0 .354l1.822 1.822c.328.328.513.773.513 1.237v2.577c0 .138.112.25.25.25h2.577c.464 0 .909.184 1.237.513l1.822 1.822a.25.25 0 0 0 .354 0l1.822-1.822a1.75 1.75 0 0 1 1.237-.513h2.578a.25.25 0 0 0 .25-.25v-2.577c0-.464.184-.91.512-1.237l1.822-1.822a.25.25 0 0 0 0-.354L18.576 10a1.75 1.75 0 0 1-.512-1.238V6.186a.25.25 0 0 0-.25-.25h-2.578A1.75 1.75 0 0 1 14 5.424z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconShape: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgShape)
export default IconShape
