import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgCloudsync = (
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
      d="M11.994 6.444a5.4 5.4 0 0 0-5.32 4.48.75.75 0 0 1-.622.614 3.028 3.028 0 0 0 .558 6.015l.084.003h4.821a6.6 6.6 0 0 0 .07 1.5H6.63q-.027 0-.053-.002h-.045A4.527 4.527 0 0 1 5.3 10.17a6.9 6.9 0 0 1 12.678-1.758 5.42 5.42 0 0 1 3.956 4.414 6.5 6.5 0 0 0-1.883-.995 3.92 3.92 0 0 0-2.715-2.028.75.75 0 0 1-.526-.397 5.4 5.4 0 0 0-4.818-2.962"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M18 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10m1.988-8.312a.49.49 0 0 0-.527.157l-.332.4a3 3 0 0 0-1.138-.227c-1.252 0-2.32.779-2.76 1.876a.5.5 0 0 0 .929.372 1.976 1.976 0 0 1 2.283-1.196l-.183.221a.51.51 0 0 0-.062.552c.091.18.28.287.479.273l1.341-.096a.5.5 0 0 0 .346-.177.5.5 0 0 0 .113-.375l-.14-1.35a.5.5 0 0 0-.349-.43m-3.993 6.624a.49.49 0 0 0 .526-.157l.333-.4c.35.146.734.227 1.137.227 1.253 0 2.32-.779 2.76-1.876a.5.5 0 0 0-.928-.372 1.976 1.976 0 0 1-2.284 1.196l.184-.221a.51.51 0 0 0 .062-.552.5.5 0 0 0-.48-.273l-1.34.096a.5.5 0 0 0-.346.178.5.5 0 0 0-.114.374l.14 1.351c.02.2.159.37.35.429"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconCloudSync: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgCloudsync)
export default IconCloudSync
