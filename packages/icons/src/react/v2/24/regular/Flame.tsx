import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFlame = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M12.704 3.487a.75.75 0 0 0-1.407 0L9.789 7.562a4.25 4.25 0 0 1-2.216 2.39l-2.977 1.363a.75.75 0 0 0 0 1.364l2.977 1.364A4.25 4.25 0 0 1 9.79 16.43l1.508 4.076a.75.75 0 0 0 1.407 0l1.508-4.076a4.25 4.25 0 0 1 2.215-2.388l2.977-1.364a.75.75 0 0 0 0-1.364L16.428 9.95a4.25 4.25 0 0 1-2.215-2.389zm-1.509 4.596L12 5.908l.805 2.175a5.75 5.75 0 0 0 2.998 3.232l1.488.682-1.489.682a5.75 5.75 0 0 0-2.997 3.232L12 18.086l-.805-2.175a5.75 5.75 0 0 0-2.997-3.232l-1.489-.682 1.489-.682a5.75 5.75 0 0 0 2.997-3.232"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M3.632 4.894a.75.75 0 0 0-.906 1.195l.951.721a.75.75 0 1 0 .906-1.195zm17.642 1.195a.75.75 0 1 0-.906-1.195l-.951.72a.75.75 0 1 0 .906 1.196zM1.5 11.213a.75.75 0 0 0 0 1.5h.693a.75.75 0 0 0 0-1.5zm20.307 0a.75.75 0 0 0 0 1.5h.693a.75.75 0 0 0 0-1.5zM4.583 18.955a.75.75 0 1 0-.906-1.195l-.761.577a.75.75 0 0 0 .906 1.195zm15.74-1.195a.75.75 0 1 0-.906 1.195l.76.577a.75.75 0 0 0 .907-1.195z"
      fill="currentColor"
    />
  </svg>
)
export const IconFlame: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFlame)
export default IconFlame
