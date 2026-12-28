import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgTexture = (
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
      d="m21 8.73-3.241.003v2.553H21zm0 4.056h-3.992l-2.799-.005.005 2.504H21zm0 3.999h-7.534l-2.197-.004V21h6.281A3.45 3.45 0 0 0 21 17.55zM9.769 21v-4.22H3v.77A3.45 3.45 0 0 0 6.45 21zM3 15.28h3.194v-2.513H3zm0-4.013h3.945l2.792.005-.005-2.543H3zM21 7.23v-.78A3.45 3.45 0 0 0 17.55 3h-3.336v4.235h2.794zM12.714 3H6.45A3.45 3.45 0 0 0 3 6.45v.78l9.714.003zm3.545 5.734v2.55l-5.023-.009-.004-2.545 2.23.005zm-8.565 4.034 5.015.01.005 2.506-2.195-.004H7.694z"
      fill="currentColor"
    />
  </svg>
)
export const IconTextureSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTexture)
export default IconTextureSolid
