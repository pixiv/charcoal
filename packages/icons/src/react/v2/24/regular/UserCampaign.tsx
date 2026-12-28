import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgUserCampaign = (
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
      d="M10.793 6.455a2.75 2.75 0 0 1 1.945-3.368l6.761-1.811a.75.75 0 0 1 .916.928L19.6 5.093l2.151 2.094a.75.75 0 0 1-.329 1.261l-7.973 2.137.192.739a2.17 2.17 0 0 1 1.582 1.747 2.2 2.2 0 0 1-.08 1.023q-.216.627-.463 1.208l1.047 4.009a.75.75 0 0 1-1.452.378l-.659-2.524a6.2 6.2 0 0 1-1.865 1.608v2.547a.75.75 0 1 1-1.5 0v-3a.75.75 0 0 1 .422-.674c1.666-.81 2.36-2.06 3.05-4.034a.67.67 0 0 0-.63-.862.67.67 0 0 0-.644.52l-.004.016c-.254 1.017-.737 1.85-1.528 2.456-.777.595-1.783.918-2.991 1.056-.963.11-1.735.568-2.278 1.308-.552.751-.897 1.834-.897 3.214a.75.75 0 1 1-1.5 0c0-1.62.405-3.036 1.188-4.102.791-1.077 1.94-1.753 3.316-1.91 1.055-.121 1.765-.386 2.25-.757.469-.359.794-.869.984-1.624a2.17 2.17 0 0 1 1.143-1.448l-.322-1.234zm2.271 2.68 6.694-1.794-1.525-1.485a.75.75 0 0 1-.2-.741l.58-2.049-5.487 1.47a1.25 1.25 0 0 0-.884 1.531z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M3.25 11.25a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0m3.5-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconUserCampaign: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgUserCampaign)
export default IconUserCampaign
