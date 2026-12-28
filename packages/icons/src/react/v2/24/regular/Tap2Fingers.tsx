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
      d="M12.5 4.195a.75.75 0 0 0 0 1.5 3.14 3.14 0 0 1 3.035 2.33.75.75 0 1 0 1.45-.389 4.64 4.64 0 0 0-4.485-3.44m-2.357 1.797a.75.75 0 0 0-.174-1.49 4.64 4.64 0 0 0-3.948 3.41.75.75 0 1 0 1.449.388 3.14 3.14 0 0 1 2.673-2.308"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M12.698 6.741a1.98 1.98 0 0 0-1.472.654 1.971 1.971 0 0 0-2.954 1.71v4.219l-1.058.742a3.285 3.285 0 0 0-.584 4.852l1.467 1.676a5.98 5.98 0 0 0 4.498 2.04h.739a5.24 5.24 0 0 0 5.24-5.238v-.001l.008-2.417a3.21 3.21 0 0 0-1.95-2.966l-1.95-.833V8.726a1.984 1.984 0 0 0-1.984-1.985m-2.456 1.892c.26 0 .472.211.472.472v3.138a.75.75 0 0 0 1.5 0V8.726a.484.484 0 1 1 .969 0v4.084a.75.75 0 0 0 1.5 0l1.359.582a1.71 1.71 0 0 1 1.04 1.581l-.008 2.42.75.002h-.75a3.74 3.74 0 0 1-3.74 3.74h-.739a4.48 4.48 0 0 1-3.37-1.529L7.759 17.93a1.785 1.785 0 0 1 .318-2.636l.195-.137V16.3a.75.75 0 0 0 1.5 0V9.105c0-.26.211-.472.471-.472"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconTap2Fingers: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgTap2Fingers)
export default IconTap2Fingers
