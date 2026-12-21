import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBrush = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M20.701 3.423a3.25 3.25 0 0 0-4.596 0l-7.648 7.648a3.75 3.75 0 0 0-1.083 2.314l-.088.974a3.2 3.2 0 0 0-.986-.036c-.865.105-1.67.564-2.3 1.326-.657.794-.844 1.664-.994 2.365l-.023.107c-.16.74-.31 1.328-.8 1.893a.75.75 0 0 0 .078 1.06.75.75 0 0 0 .74.877h17.548a.75.75 0 0 0 0-1.501H8.487a4.7 4.7 0 0 0 .596-.581c.507-.627.81-1.505.81-2.37 0-.262-.028-.531-.09-.797l.769-.018a3.75 3.75 0 0 0 2.562-1.098l7.567-7.566a3.25 3.25 0 0 0 0-4.597M6.481 15.812c-.44.053-.91.291-1.325.792-.42.508-.539 1.056-.705 1.825l-.002.01c-.113.518-.247 1.12-.568 1.732a4.2 4.2 0 0 0 1.562.018c.96-.156 1.888-.593 2.481-1.273.274-.344.469-.878.469-1.417 0-.531-.184-.985-.564-1.279-.436-.337-.909-.461-1.349-.408"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconBrushSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBrush)
export default IconBrushSolid
