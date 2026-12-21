import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgDeviceRotation = (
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
      d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm2.5 13.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M13.465 22H19a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-5v7c0 .729-.195 1.412-.535 2"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M15.07 5.08C14.363 5 13.4 5 12 5a1 1 0 1 1 0-2h.062c1.322 0 2.4 0 3.228.092.835.093 1.638.297 2.23.888.591.592.795 1.395.888 2.23q.044.411.064.903l.32-.32a1 1 0 1 1 1.415 1.414l-2 2a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414l.26.26a10 10 0 0 0-.047-.622c-.079-.713-.219-.94-.315-1.036s-.323-.236-1.036-.315"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconDeviceRotation24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgDeviceRotation)
export default IconDeviceRotation24
