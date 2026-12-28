import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTap2Fingers = (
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
      d="M12.5 1.691a.75.75 0 1 0 0 1.5 5.775 5.775 0 0 1 5.578 4.28.75.75 0 0 0 1.449-.388A7.275 7.275 0 0 0 12.5 1.691M9.894 3.502a.75.75 0 0 0-.16-1.492 7.275 7.275 0 0 0-6.256 5.351.75.75 0 0 0 1.449.388 5.775 5.775 0 0 1 4.967-4.247"
      fill="currentColor"
    />
    <path
      d="M12.5 4.195a.75.75 0 0 0 0 1.5 3.14 3.14 0 0 1 3.035 2.33.75.75 0 1 0 1.45-.389 4.64 4.64 0 0 0-4.485-3.44m-2.357 1.797a.75.75 0 0 0-.174-1.49 4.64 4.64 0 0 0-3.948 3.41.75.75 0 1 0 1.449.388 3.14 3.14 0 0 1 2.673-2.308M9.85 7.392c.46 0 .834.373.834.834v3.633a.579.579 0 0 0 1.157 0V7.788a.85.85 0 1 1 1.7 0V12l3.12.916q.247.106.466.264c.584.424.928 1.102.926 1.824v1.692l-.009 1.125a4.62 4.62 0 0 1-4.617 4.617h-.855a5.47 5.47 0 0 1-4.117-1.868l-1.698-1.94a2.355 2.355 0 0 1 .418-3.478l.682-.478v1.881a.579.579 0 1 0 1.157 0V8.226c0-.46.374-.834.835-.834"
      fill="currentColor"
    />
  </svg>
)
export const IconTap2FingersSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTap2Fingers)
export default IconTap2FingersSolid
