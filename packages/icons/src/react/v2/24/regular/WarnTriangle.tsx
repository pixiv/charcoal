import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgWarntriangle = (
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
      d="M12 8.437a.75.75 0 0 1 .75.75v4.6a.75.75 0 0 1-1.5 0v-4.6a.75.75 0 0 1 .75-.75m.03 9.263c.53 0 .96-.448.96-1s-.43-1-.96-1h-.078c-.531 0-.962.448-.962 1s.43 1 .962 1z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M9.614 4.394c1.058-1.84 3.713-1.839 4.77.002L21.52 16.83c1.053 1.833-.27 4.119-2.385 4.119H4.848c-2.115 0-3.439-2.288-2.384-4.121zm3.468.748a1.25 1.25 0 0 0-2.167 0L3.764 17.577a1.25 1.25 0 0 0 1.084 1.873h14.288a1.25 1.25 0 0 0 1.084-1.872z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconWarnTriangle: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgWarntriangle)
export default IconWarnTriangle
