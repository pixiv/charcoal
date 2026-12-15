import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBrushsize = (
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
      d="M16.106 3.423a3.25 3.25 0 1 1 4.596 4.597l-7.567 7.567a3.75 3.75 0 0 1-2.562 1.097l-.77.018c.062.266.09.535.09.798 0 .864-.303 1.742-.81 2.369l-.016.018c-.88 1.017-2.168 1.584-3.383 1.782-1.194.195-2.486.058-3.361-.547a.75.75 0 0 1-.14-1.108c.49-.565.64-1.153.8-1.893l.023-.107c.15-.701.337-1.571.994-2.365.63-.762 1.435-1.221 2.3-1.326.332-.04.664-.027.987.036l.088-.974a3.75 3.75 0 0 1 1.083-2.314zm3.535 1.061a1.75 1.75 0 0 0-2.475 0L9.52 12.132a2.25 2.25 0 0 0-.65 1.388l-.09.988a.645.645 0 0 0 .658.703l1.1-.027a2.25 2.25 0 0 0 1.537-.658l7.567-7.567a1.75 1.75 0 0 0 0-2.475M6.481 15.812c-.44.053-.91.291-1.325.792-.42.508-.539 1.056-.705 1.825l-.002.01c-.113.518-.247 1.12-.568 1.732a4.2 4.2 0 0 0 1.562.018c.96-.156 1.888-.593 2.481-1.273.274-.344.469-.878.469-1.417 0-.531-.184-.985-.564-1.279-.436-.337-.909-.461-1.349-.408"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M18.049 13.74a.75.75 0 1 0 0 1.5h1.72l-4.529 4.53v-1.721a.75.75 0 1 0-1.5 0v3.46c0 .415.336.75.75.75h3.461a.75.75 0 0 0 0-1.5h-1.58l4.389-4.387v1.58a.75.75 0 0 0 1.5 0V14.49a.75.75 0 0 0-.75-.75z"
      fill="currentColor"
    />
  </svg>
)
export const IconBrushSize: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBrushsize)
export default IconBrushSize
