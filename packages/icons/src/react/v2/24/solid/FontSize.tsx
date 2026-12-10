import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFontSize = (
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
      d="M9.406 3c-.69 0-1.25.56-1.25 1.25v1.548a1.25 1.25 0 0 0 2.5 0V5.5h3.42V19h-.848a1.25 1.25 0 0 0 0 2.5h4.196a1.25 1.25 0 1 0 0-2.5h-.848V5.5h3.42v.298a1.25 1.25 0 1 0 2.5 0V4.25c0-.69-.56-1.25-1.25-1.25z"
      fill="currentColor"
    />
    <path
      d="M2.754 10.197c-.69 0-1.25.56-1.25 1.25v1.077a1.25 1.25 0 0 0 2.488.173h1.294V19h-.043a1.25 1.25 0 1 0 0 2.5h2.585a1.25 1.25 0 1 0 0-2.5h-.042v-6.303h1.293a1.25 1.25 0 0 0 2.488-.173v-1.077c0-.69-.56-1.25-1.25-1.25z"
      fill="currentColor"
    />
  </svg>
)
export const IconFontSizeSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFontSize)
export default IconFontSizeSolid
