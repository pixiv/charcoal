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
      d="M16 4.25q.236 0 .465.028A2.75 2.75 0 0 0 14 2.75h-4a2.75 2.75 0 0 0-2.464 1.528q.228-.027.464-.028zm1 2.5c.55 0 1.077.093 1.568.265A2.75 2.75 0 0 0 16 5.25H8a2.75 2.75 0 0 0-2.568 1.765A4.7 4.7 0 0 1 7 6.75zm-9.354 5.016a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M7 7.75a3.75 3.75 0 0 0-3.75 3.75v6a4 4 0 0 0 .005.194A3.75 3.75 0 0 0 7 21.25h10a3.75 3.75 0 0 0 3.75-3.75v-6A3.75 3.75 0 0 0 17 7.75zm12.25 8.282V11.5A2.25 2.25 0 0 0 17 9.25H7a2.25 2.25 0 0 0-2.25 2.25v4.565l2.133-1.674a2.75 2.75 0 0 1 3.422.021l3.143 2.53a.25.25 0 0 0 .302.009l1.776-1.26a2.75 2.75 0 0 1 3.072-.076zM4.793 17.939A2.25 2.25 0 0 0 7 19.75h10a2.25 2.25 0 0 0 2.23-1.951l-1.44-.92a1.25 1.25 0 0 0-1.396.034l-1.776 1.26a1.75 1.75 0 0 1-2.11-.063l-3.143-2.53a1.25 1.25 0 0 0-1.556-.009z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconAlbum: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAlbum)
export default IconAlbum
