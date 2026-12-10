import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgThread = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M9.283 2.125a7.15 7.15 0 0 1 6.72 4.752l.23.65a8 8 0 0 0-2.1.063l-.015-.044a5.144 5.144 0 1 0-9.062 4.675l.252.36-.337 1.537 1.754-.364.306.149a7 7 0 0 0 .479.2l.046.019.012.004q.003 0 .003.002l.019.006a8 8 0 0 0-.061 2.121c-.31-.12-.62-.236-.927-.36l-.116-.048-4.13.857.815-3.712A7.144 7.144 0 0 1 9.283 2.125"
      fill="currentColor"
    />
    <path
      d="M11 15.438a4.437 4.437 0 1 1 8.067 2.553l-.229.325.17 1.186-1.373-.196-.275.132a4.437 4.437 0 0 1-6.36-4m-2 0a6.438 6.438 0 0 0 8.94 5.932l3.425.49-.437-3.06A6.438 6.438 0 1 0 9 15.438"
      fill="currentColor"
    />
  </svg>
)
export const IconThread24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgThread)
export default IconThread24
