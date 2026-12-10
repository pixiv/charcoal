import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlbumadd = (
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
      d="M16 4.25q.236 0 .465.028A2.75 2.75 0 0 0 14 2.75h-4a2.75 2.75 0 0 0-2.464 1.528q.228-.027.464-.028zm1 2.5c.55 0 1.077.093 1.568.265A2.75 2.75 0 0 0 16 5.25H8a2.75 2.75 0 0 0-2.568 1.765A4.7 4.7 0 0 1 7 6.75z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M6.25 7.75a3 3 0 0 0-3 3v6.547l3.627-2.887a2.75 2.75 0 0 1 3.437.01l1.602 1.288a6.503 6.503 0 0 1 8.834-3.6V10.75a3 3 0 0 0-3-3zm1.396 4.016a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m9.373 15.588 2.161 1.739a6.47 6.47 0 0 0 .835 3.923H6.25a3 3 0 0 1-2.878-2.15 1 1 0 0 0 .118-.077l4.321-3.44a1.25 1.25 0 0 1 1.562.005"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m.5-2.25V18.5h2.25a.5.5 0 0 0 0-1H18.5v-2.25a.5.5 0 0 0-1 0v2.25h-2.25a.5.5 0 0 0 0 1h2.25v2.25a.5.5 0 0 0 1 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAlbumAddSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlbumadd)
export default IconAlbumAddSolid
