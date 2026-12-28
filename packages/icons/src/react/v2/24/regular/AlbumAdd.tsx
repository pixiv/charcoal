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
      d="M16 4.25q.236 0 .465.028A2.75 2.75 0 0 0 14 2.75h-4a2.75 2.75 0 0 0-2.464 1.528q.228-.027.464-.028zm1 2.5c.55 0 1.077.093 1.568.265A2.75 2.75 0 0 0 16 5.25H8a2.75 2.75 0 0 0-2.568 1.765A4.7 4.7 0 0 1 7 6.75zm-10 1a3.75 3.75 0 0 0-3.75 3.75v6a4 4 0 0 0 .005.194A3.75 3.75 0 0 0 7 21.25h5.37a6.5 6.5 0 0 1-.632-1.5H7a2.25 2.25 0 0 1-2.207-1.811l3.016-2.368a1.25 1.25 0 0 1 1.556.01l2.17 1.746a6.5 6.5 0 0 1 .38-1.619l-1.61-1.296a2.75 2.75 0 0 0-3.422-.02L4.75 16.064V11.5A2.25 2.25 0 0 1 7 9.25h10a2.25 2.25 0 0 1 2.25 2.25v.12a6.5 6.5 0 0 1 1.5.489V11.5A3.75 3.75 0 0 0 17 7.75z"
      fill="currentColor"
    />
    <path d="M7.646 11.766a1 1 0 1 1-2 0 1 1 0 0 1 2 0" fill="currentColor" />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m.5-2.25V18.5h2.25a.5.5 0 0 0 0-1H18.5v-2.25a.5.5 0 0 0-1 0v2.25h-2.25a.5.5 0 0 0 0 1h2.25v2.25a.5.5 0 0 0 1 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAlbumAdd: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlbumadd)
export default IconAlbumAdd
