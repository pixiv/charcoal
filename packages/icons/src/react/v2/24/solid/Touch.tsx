import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTouch = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M3 6.45A3.45 3.45 0 0 1 6.45 3h11.1A3.45 3.45 0 0 1 21 6.45v11.1a3.45 3.45 0 0 1-2.49 3.315 6.47 6.47 0 0 0 1.1-3.614v-.004l.005-1.904a5.25 5.25 0 0 0-2.803-4.659l-1.35-.708c-.286-.15-.623-.328-.925-.474a8 8 0 0 0-.73-.315 3.521 3.521 0 0 0-7.026.332v3.076l-.345.242a4.65 4.65 0 0 0-.827 6.866L6.744 21H6.45A3.45 3.45 0 0 1 3 17.55z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M10.301 7.498a2.02 2.02 0 0 0-2.02 2.02v3.856l-.984.69a3.15 3.15 0 0 0-.56 4.651l1.39 1.586a5.7 5.7 0 0 0 4.285 1.944h.699a5 5 0 0 0 4.998-4.997l.006-1.91a3.75 3.75 0 0 0-2.001-3.326l-1.085-.57-.288-.15c-.281-.149-.58-.306-.855-.438-.355-.171-.774-.353-1.14-.407l-.424-.063V9.52a2.02 2.02 0 0 0-2.02-2.021M8.16 15.293l.138-.097a.75.75 0 0 0 1.484-.154V9.52a.52.52 0 1 1 1.041 0v2.589a.75.75 0 0 0 1.5 0V11.9l.207.03c.113.017.345.1.706.274.25.12.51.258.783.401l.317.167c.287.15.682.356 1.08.566a2.25 2.25 0 0 1 1.2 1.995l-.006 1.911.75.002h-.75a3.5 3.5 0 0 1-3.498 3.498h-.699c-1.21 0-2.36-.522-3.157-1.432l-1.389-1.586a1.65 1.65 0 0 1 .293-2.434"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTouchSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTouch)
export default IconTouchSolid
