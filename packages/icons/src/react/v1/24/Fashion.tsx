import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFashion = (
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
      d="m18 11-.316-.949-.684.228V11zM6 11h1v-.72l-.684-.229zm3-7 .894-.447a1 1 0 0 0-1.058-.54zm6 0 .164-.986a1 1 0 0 0-1.058.539zm.835.14L16 3.152zm-7.67 0L8 3.152zm-4.481 6.088L4 9.279zm16.632 0L20 9.279zm-.152-5.367L20 5.847zm.836.986h-1V9.28h2V5.847zm-.684 4.38L20 9.28l-2.316.772L18 11l.316.949 2.317-.772zM18 11h-1v8h2v-8zM6 19h1v-8H5v8zm0-8 .316-.949L4 9.28l-.316.949-.316.949 2.316.772zM3 9.28h1V5.846H2V9.28zM9 4l-.894.448.001.002.002.004.07.128a5.6 5.6 0 0 0 .864 1.125C9.652 6.317 10.64 7 12 7V5c-.641 0-1.152-.316-1.543-.707a3.6 3.6 0 0 1-.565-.744l.001.001v.001l.001.001zm3 2v1c1.359 0 2.348-.684 2.957-1.293a5.6 5.6 0 0 0 .914-1.214l.02-.039.002-.004.001-.002L15 4l-.894-.448V3.55l.002-.001v-.002l-.002.005-.021.038a3.6 3.6 0 0 1-.542.703C13.152 4.683 12.64 5 12 5zm3-2-.164.986.835.14.164-.987.165-.986-.836-.14zm.835.14-.164.986L20 5.847l.164-.986.165-.987-4.33-.721zm-12 .72L4 5.848l4.329-.721-.164-.987L8 3.153l-4.329.721zm4.33-.72.164.986.835-.14L9 4l-.164-.986L8 3.153zM17 20v-1h-5v2h5zm-5 0v-1H7v2h5zm-8.316-9.772L4 9.279H2a2 2 0 0 0 1.368 1.898zM18 19h-1v2a2 2 0 0 0 2-2zm3-9.72h-1l.316.948.317.949A2 2 0 0 0 22 9.279zm0-3.433h1a2 2 0 0 0-1.671-1.973l-.165.987-.164.986zM6 19H5a2 2 0 0 0 2 2v-2zM3 5.847h1l-.164-.986-.165-.987A2 2 0 0 0 2 5.847z"
      fill="currentColor"
    />
  </svg>
)
export const IconFashion24: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFashion)
export default IconFashion24
