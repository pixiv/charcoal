import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFormatLetterSpacing = (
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
      d="M6.108 16.808c0-.45-.54-.67-.85-.35l-2.3 2.29c-.2.2-.2.51 0 .71l2.3 2.29a.5.5 0 0 0 .85-.36v-1.29h12v1.29c0 .45.54.67.85.35l2.29-2.29c.2-.2.2-.51 0-.71l-2.29-2.29a.5.5 0 0 0-.85.36v1.29h-12z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M6 4a1 1 0 0 0-2 0v9a1 1 0 1 0 2 0zm13-1a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12 4a1 1 0 0 1 .92.606l3 7a1 1 0 0 1-1.84.788L13.484 11h-2.966l-.598 1.394a1 1 0 0 1-1.838-.788l3-7A1 1 0 0 1 12 4m.626 5L12 7.539 11.374 9z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconFormatLetterSpacing24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFormatLetterSpacing)
export default IconFormatLetterSpacing24
