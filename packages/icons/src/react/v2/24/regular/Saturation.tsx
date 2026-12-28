import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgSaturation = (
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
      d="M16.528 6.71a3.356 3.356 0 1 0-6.374-2.102 3.356 3.356 0 0 0 6.374 2.102m-2.606-2.814a1.857 1.857 0 1 1-1.163 3.527 1.857 1.857 0 0 1 1.163-3.527M8.462 16.91a1.995 1.995 0 1 0-1.25 3.79 1.995 1.995 0 0 0 1.25-3.79m-1.285 1.677a.695.695 0 1 1 1.32.435.695.695 0 0 1-1.32-.435M3.48 7.12a2.923 2.923 0 1 1 5.552 1.83 2.923 2.923 0 0 1-5.551-1.83m3.222-.436a1.423 1.423 0 1 0-.89 2.702 1.423 1.423 0 0 0 .89-2.702m-1.235 5.449a2.331 2.331 0 1 0-1.46 4.428 2.331 2.331 0 0 0 1.46-4.428m-1.52 1.954a.83.83 0 1 1 1.579.52.83.83 0 0 1-1.578-.52m17.836.02a3.913 3.913 0 1 1-7.432-2.45 3.913 3.913 0 0 1 7.432 2.45m-4.44.972a2.313 2.313 0 1 0 1.448-4.394 2.313 2.313 0 0 0-1.448 4.393"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path d="M12 22.253a1 1 0 1 0 0-2 1 1 0 0 0 0 2" fill="currentColor" />
  </svg>
)
export const IconSaturation: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgSaturation)
export default IconSaturation
