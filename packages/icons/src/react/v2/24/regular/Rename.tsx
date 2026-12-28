import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRename = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M17.08 4.428a.75.75 0 1 0-.66-1.346l-.366.18a2.25 2.25 0 0 1-1.983 0l-.365-.18a.75.75 0 0 0-.661 1.346l.365.18q.437.213.902.308V19.07q-.465.096-.902.308l-.365.18a.75.75 0 1 0 .66 1.346l.366-.179a2.25 2.25 0 0 1 1.983 0l.365.18a.75.75 0 0 0 .661-1.347l-.365-.18a3.8 3.8 0 0 0-.903-.308V4.916q.466-.095.903-.308z"
      fill="currentColor"
    />
    <path
      d="M18 17.75h-.687v-1.5H18A2.25 2.25 0 0 0 20.25 14v-4A2.25 2.25 0 0 0 18 7.75h-.687v-1.5H18A3.75 3.75 0 0 1 21.75 10v4A3.75 3.75 0 0 1 18 17.75m-12-10h6.813v-1.5H6A3.75 3.75 0 0 0 2.25 10v4A3.75 3.75 0 0 0 6 17.75h6.813v-1.5H6A2.25 2.25 0 0 1 3.75 14v-4A2.25 2.25 0 0 1 6 7.75"
      fill="currentColor"
    />
  </svg>
)
export const IconRename: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRename)
export default IconRename
