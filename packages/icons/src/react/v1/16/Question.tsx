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
    height={16}
    viewBox="0 0 16 16"
    width={16}
    ref={ref}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8m8 6A6 6 0 1 0 8 2a6 6 0 0 0 0 12"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M8.837 11.626a.837.837 0 1 1-1.674 0 .837.837 0 0 1 1.674 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M8 4.653c-.924 0-1.674.749-1.674 1.673a.558.558 0 1 1-1.116 0 2.79 2.79 0 1 1 5.58 0c0 .66-.168 1.162-.456 1.558-.277.38-.636.62-.923.798l-.13.082c-.242.15-.404.25-.53.38-.112.118-.193.26-.193.53a.558.558 0 0 1-1.116 0c0-.567.198-.983.504-1.302.233-.243.534-.427.768-.57l.106-.066c.272-.17.47-.314.612-.509.13-.18.242-.444.242-.9 0-.925-.75-1.674-1.674-1.674"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M8.837 11.626a.837.837 0 1 1-1.674 0 .837.837 0 0 1 1.674 0Zm-2.51-5.3a1.674 1.674 0 1 1 3.347 0c0 .457-.112.722-.242.901-.142.195-.34.34-.612.51l-.106.065c-.234.143-.535.327-.768.57-.306.319-.504.735-.504 1.302a.558.558 0 0 0 1.116 0c0-.27.08-.412.193-.53.126-.13.288-.23.53-.38l.13-.082c.287-.178.646-.418.923-.798.288-.396.456-.898.456-1.558a2.79 2.79 0 0 0-5.58 0 .558.558 0 1 0 1.116 0Z"
      stroke="currentColor"
      strokeWidth={0.3}
    />
  </svg>
)
export const IconQuestion16: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgQuestion)
export default IconQuestion16
