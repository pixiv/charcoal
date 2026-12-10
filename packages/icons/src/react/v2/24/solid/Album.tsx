import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAlbum = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M6.25 7.75a3 3 0 0 0-3 3v6.547l3.627-2.887a2.75 2.75 0 0 1 3.437.01l3.134 2.522a.25.25 0 0 0 .302.009l1.732-1.23a2.75 2.75 0 0 1 3.155-.02l2.113 1.46V10.75a3 3 0 0 0-3-3zm1.396 4.016a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M20.678 18.906a.8.8 0 0 1-.17-.088l-2.724-1.883a1.25 1.25 0 0 0-1.434.01l-1.732 1.229a1.75 1.75 0 0 1-2.11-.064l-3.135-2.522a1.25 1.25 0 0 0-1.562-.004l-4.32 3.44a1 1 0 0 1-.119.076 3 3 0 0 0 2.878 2.15h11.5a3 3 0 0 0 2.928-2.344"
      fill="currentColor"
    />
  </svg>
)
export const IconAlbumSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlbum)
export default IconAlbumSolid
