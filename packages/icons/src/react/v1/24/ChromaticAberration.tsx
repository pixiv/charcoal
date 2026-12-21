import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgChromaticAberration = (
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
      d="M12 20.132a6.5 6.5 0 0 1-6.5-11.26 6.5 6.5 0 0 1 13-.001 6.5 6.5 0 0 1-6.5 11.26m2.882-7.8a4.5 4.5 0 0 0 1.44-2.203 4.5 4.5 0 0 0-2.63.147c.515.6.92 1.295 1.19 2.055m-1.807.914A4.5 4.5 0 0 0 12 11.385a4.5 4.5 0 0 0-1.075 1.86 4.5 4.5 0 0 0 2.15 0m.112 2.02A4.5 4.5 0 0 1 12 17.616a4.5 4.5 0 0 1-1.187-2.348 6.5 6.5 0 0 0 2.374 0m.506 3.458a6.47 6.47 0 0 0 1.56-4.22 6.52 6.52 0 0 0 2.876-3.46 4.5 4.5 0 0 1-4.437 7.68m-3.386 0a4.5 4.5 0 0 1-4.437-7.68 6.52 6.52 0 0 0 2.878 3.46 6.48 6.48 0 0 0 1.56 4.22m-2.63-8.595a4.5 4.5 0 0 0 1.441 2.202 6.5 6.5 0 0 1 1.19-2.055 4.5 4.5 0 0 0-2.63-.146m-.112-2.02a6.54 6.54 0 0 1 4.435.76 6.54 6.54 0 0 1 4.435-.76 4.501 4.501 0 0 0-8.87 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconChromaticAberration24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgChromaticAberration)
export default IconChromaticAberration24
