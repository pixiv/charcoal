import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgEyeclosed = (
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
      d="M3.614 9.357a.75.75 0 0 1 1.03.257c.453.757 1.39 1.933 2.684 2.913 1.29.978 2.885 1.723 4.672 1.723s3.381-.745 4.672-1.723c1.293-.98 2.23-2.156 2.685-2.913a.75.75 0 1 1 1.286.772 11.3 11.3 0 0 1-1.386 1.81l1.273 1.274a.75.75 0 1 1-1.06 1.06l-1.292-1.292q-.288.248-.6.485c-.673.51-1.44.98-2.29 1.34l.44 1.755a.75.75 0 1 1-1.456.364l-.412-1.65a8 8 0 0 1-1.86.218 8 8 0 0 1-1.86-.218l-.412 1.65a.75.75 0 1 1-1.456-.364l.44-1.756a10.8 10.8 0 0 1-2.29-1.34q-.312-.236-.6-.484L4.53 14.53a.75.75 0 0 1-1.06-1.06l1.273-1.273c-.61-.66-1.08-1.3-1.386-1.811a.75.75 0 0 1 .257-1.029"
      fill="currentColor"
    />
  </svg>
)
export const IconEyeClosed: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgEyeclosed)
export default IconEyeClosed
