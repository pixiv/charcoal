import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTShirt = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M14.92 3.545c.413-.242.948-.374 1.506-.197l4.348 1.377a1.75 1.75 0 0 1 1.222 1.668v2.735a2.75 2.75 0 0 1-3.316 2.691v5.427a2.75 2.75 0 0 1-2.75 2.75H8.07a2.75 2.75 0 0 1-2.75-2.75V11.85a2.75 2.75 0 0 1-3.316-2.691V6.405A1.75 1.75 0 0 1 3.25 4.729l4.394-1.32c1.098-.33 2.016.467 2.396 1.167A2.23 2.23 0 0 0 12 5.75c.85 0 1.595-.482 1.974-1.201a2.56 2.56 0 0 1 .946-1.005m.76 1.294a1.06 1.06 0 0 0-.379.41A3.73 3.73 0 0 1 12 7.251a3.73 3.73 0 0 1-3.278-1.959 1 1 0 0 0-.365-.389c-.13-.076-.22-.076-.28-.058l-4.395 1.32a.25.25 0 0 0-.178.24v2.754c0 .805.749 1.4 1.533 1.218a1.455 1.455 0 0 1 1.784 1.417v5.452c0 .69.56 1.25 1.25 1.25h7.859c.69 0 1.25-.56 1.25-1.25v-5.515a1.43 1.43 0 0 1 1.77-1.389 1.25 1.25 0 0 0 1.546-1.214V6.393a.25.25 0 0 0-.174-.238l-4.348-1.377c-.062-.02-.156-.02-.294.06"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTShirt: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTShirt)
export default IconTShirt
