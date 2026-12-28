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
      d="M13.454 2.67a2.71 2.71 0 0 0-2.907 0L2.802 7.581a1.727 1.727 0 0 0 0 2.917l7.745 4.911c.296.188.62.313.953.376v-.035a4.25 4.25 0 0 1 4.25-4.25h3.868l1.58-1.002a1.727 1.727 0 0 0 0-2.917zM9.738 16.684a4.2 4.2 0 0 0 1.762.627v2.94c0 .524.095 1.027.27 1.492a2.7 2.7 0 0 1-1.223-.412L2.802 16.42a1.727 1.727 0 0 1 0-2.917l.96-.609z"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M15.75 13A2.75 2.75 0 0 0 13 15.75v4.5q0 .072.004.142l2.03-2.03a2.49 2.49 0 0 1 3.52 0l3.734 3.735A2.74 2.74 0 0 0 23 20.25v-4.5A2.75 2.75 0 0 0 20.25 13zM21 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="m20.974 22.904-3.481-3.48a.99.99 0 0 0-1.399 0l-2.515 2.514A2.75 2.75 0 0 0 15.75 23h4.5q.376 0 .724-.096"
      fill="currentColor"
    />
  </svg>
)
export const IconLayerImageMaterialSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgLayerimageMaterial)
export default IconLayerImageMaterialSolid
