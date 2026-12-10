import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgAnnouncement = (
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
      d="m11.366 5.858 7.272-2.828A1 1 0 0 1 20 3.962v3.164a4.002 4.002 0 0 1 0 7.748v3.164a1 1 0 0 1-1.362.932l-7.272-2.828a3 3 0 0 0-.756-.185l-.61-.068V6.11l.61-.068a3 3 0 0 0 .756-.185M21 11a2 2 0 0 0-1-1.732v3.464A2 2 0 0 0 21 11"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m8 6.333-3.331.37A3 3 0 0 0 2 9.686v2.63a3 3 0 0 0 2.669 2.982l3.331.37zM4.586 17.286l.902 3.008a2.395 2.395 0 0 0 4.587-1.377l-.316-1.055-5.09-.565z"
      fill="currentColor"
    />
  </svg>
)
export const IconAnnouncement24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgAnnouncement)
export default IconAnnouncement24
