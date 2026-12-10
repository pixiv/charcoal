import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgQuestion = (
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
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1.179 15.254a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0m.058-3.98c.01-.02.02-.04.03-.05.272-.4.651-.732 1.036-1.069.886-.777 1.8-1.579 1.494-3.281-.29-1.69-1.64-3.08-3.33-3.33-2.06-.3-3.88.97-4.43 2.79-.17.58.27 1.17.87 1.17h.2c.41 0 .74-.29.88-.65.32-.89 1.26-1.5 2.3-1.28.96.2 1.66 1.15 1.57 2.13-.068.763-.613 1.186-1.219 1.654-.377.293-.778.603-1.101 1.026l-.01-.01a.3.3 0 0 0-.046.066l-.034.054q-.023.038-.05.075-.027.038-.05.075c-.09.14-.16.28-.22.44a.2.2 0 0 1-.025.05q-.016.021-.025.05c-.01.01-.01.02-.01.03-.12.36-.2.79-.2 1.3h2.01a2.1 2.1 0 0 1 .18-.89c.01-.04.02-.08.04-.11.04-.08.09-.16.14-.24"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconQuestion24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgQuestion)
export default IconQuestion24
