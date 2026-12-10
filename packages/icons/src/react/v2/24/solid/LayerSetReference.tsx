import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayersetReference = (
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
      d="M13.453 2.67a2.71 2.71 0 0 0-2.906 0L4.9 6.25H9A2.75 2.75 0 0 1 11.75 9v6.82a2.7 2.7 0 0 0 1.703-.41l7.745-4.912a1.727 1.727 0 0 0 0-2.917zm2.708 5.213a1.53 1.53 0 0 0-.848-.245c-.272 0-.58.068-.848.247-.273.184-.51.5-.51.913.001.413.24.728.514.91.267.179.576.246.848.245.271 0 .58-.068.847-.247.273-.184.51-.5.51-.913s-.24-.728-.513-.91"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M2.802 10.498a1.728 1.728 0 0 1-.225-2.748H9c.69 0 1.25.56 1.25 1.25v6.221z"
      fill="currentColor"
    />
    <path
      d="m2.802 13.503 1.217-.772 5.867 3.72a3.95 3.95 0 0 0 4.228 0l5.867-3.72 1.217.772a1.727 1.727 0 0 1 0 2.917l-7.745 4.91a2.71 2.71 0 0 1-2.907 0l-7.744-4.91a1.727 1.727 0 0 1 0-2.917"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerSetReferenceSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayersetReference)
export default IconLayerSetReferenceSolid
