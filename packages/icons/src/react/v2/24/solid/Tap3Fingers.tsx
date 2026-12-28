import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTap3Fingers = (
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
      d="M12.2 1.81c-.882 0-1.752.161-2.567.469a.75.75 0 1 0 .53 1.403 5.78 5.78 0 0 1 4.076 0 .75.75 0 0 0 .53-1.403A7.3 7.3 0 0 0 12.2 1.81m-4.567 2.5a.75.75 0 1 0-.64-1.356 7.27 7.27 0 0 0-4.086 5.474.75.75 0 0 0 1.483.228A5.78 5.78 0 0 1 7.633 4.31m9.566-1.071a.75.75 0 0 0-.64 1.357A5.77 5.77 0 0 1 19.8 8.94a.75.75 0 1 0 1.483-.228 7.28 7.28 0 0 0-4.085-5.474M12.2 4.314c-.691 0-1.37.155-1.988.448a.75.75 0 1 0 .642 1.356 3.14 3.14 0 0 1 2.523-.075.75.75 0 0 0 .562-1.391 4.6 4.6 0 0 0-1.738-.338M8.615 6.626A.75.75 0 0 0 7.913 5.3a4.64 4.64 0 0 0-2.418 3.399.75.75 0 1 0 1.483.228 3.14 3.14 0 0 1 1.637-2.301m7.663-1.041a.75.75 0 0 0-.702 1.326 3.14 3.14 0 0 1 1.637 2.3.75.75 0 1 0 1.483-.227 4.64 4.64 0 0 0-2.419-3.399m-4.828 2.912v-.469a.84.84 0 0 1 1.68 0v4.08a.579.579 0 0 0 1.156 0v-3.17a.835.835 0 1 1 1.67 0v4.471c.463 0 .936.51 1.219.815l.003.003c.21.227.464.785.462 1.494v1.509l-.008.84a4.617 4.617 0 0 1-4.617 4.618h-.855a5.47 5.47 0 0 1-4.117-1.867l-1.714-1.958a2.37 2.37 0 0 1 .398-3.482l.718-.517v1.941a.579.579 0 1 0 1.158 0V8.497a.845.845 0 0 1 1.69 0v3.612a.579.579 0 0 0 1.157 0z"
      fill="currentColor"
    />
  </svg>
)
export const IconTap3FingersSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTap3Fingers)
export default IconTap3FingersSolid
