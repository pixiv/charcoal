import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgLayerimageMaterial = (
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
      d="M12.656 3.928c-.4-.254-.91-.254-1.311 0L3.601 8.84a.237.237 0 0 0 0 .4l7.744 4.911q.191.12.403.165a4.2 4.2 0 0 0-.248 1.435v.044a2.7 2.7 0 0 1-.958-.377l-7.745-4.91a1.737 1.737 0 0 1 0-2.935l7.745-4.91a2.72 2.72 0 0 1 2.917 0l7.744 4.91a1.737 1.737 0 0 1 0 2.934l-1.567.994h-2.8L20.4 9.24a.237.237 0 0 0 0-.4zM11.5 20.155v.095c0 .529.097 1.035.273 1.503a2.7 2.7 0 0 1-1.231-.415l-7.745-4.91a1.737 1.737 0 0 1 0-2.934l.956-.606 1.4.888-1.552.985a.237.237 0 0 0 0 .4l7.744 4.91q.075.048.155.084"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M15.75 13A2.75 2.75 0 0 0 13 15.75v4.5q0 .072.004.142l2.03-2.03a2.49 2.49 0 0 1 3.52 0l3.734 3.735A2.74 2.74 0 0 0 23 20.25v-4.5A2.75 2.75 0 0 0 20.25 13zM21 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m20.974 22.904-3.481-3.481a.99.99 0 0 0-1.399 0l-2.515 2.515A2.75 2.75 0 0 0 15.749 23h4.5q.378-.001.725-.096"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerImageMaterial: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayerimageMaterial)
export default IconLayerImageMaterial
