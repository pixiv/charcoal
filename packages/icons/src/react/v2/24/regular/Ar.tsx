import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAr = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M4.04 6.458A2.417 2.417 0 0 1 6.458 4.04h1.319a.75.75 0 1 0 0-1.5H6.458A3.917 3.917 0 0 0 2.54 6.458v1.319a.75.75 0 0 0 1.5 0zM16.224 2.54a.75.75 0 0 0 0 1.5h1.315a2.417 2.417 0 0 1 2.417 2.418v1.319a.75.75 0 0 0 1.5 0V6.458a3.917 3.917 0 0 0-3.917-3.917zM4.04 16.223a.75.75 0 0 0-1.5 0v1.324a3.917 3.917 0 0 0 3.917 3.917h1.32a.75.75 0 0 0 0-1.5h-1.32a2.417 2.417 0 0 1-2.417-2.417zm17.416 0a.75.75 0 0 0-1.5 0v1.316a2.417 2.417 0 0 1-2.417 2.417h-1.315a.75.75 0 0 0 0 1.5h1.315a3.917 3.917 0 0 0 3.917-3.917z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12.336 5.522a.75.75 0 0 0-.671 0l-5.27 2.635a.75.75 0 0 0-.424.688v6.322c0 .284.16.544.415.671l5.265 2.633a.75.75 0 0 0 .698 0l5.266-2.633a.75.75 0 0 0 .414-.67V8.844a.75.75 0 0 0-.424-.688zm.414 11.071 3.78-1.89v-4.546l-3.78 2.268zm-1.5 0v-4.168l-3.779-2.268v4.547zm.75-5.468 3.722-2.233L12 7.032 8.28 8.891z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAr: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAr)
export default IconAr
