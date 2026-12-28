import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBrushpress = (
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
      d="M7.832 16.044c-.84 0-1.733-.205-2.462-.96a.75.75 0 0 1 .103-1.132l.012-.009.062-.051a2 2 0 0 0 .224-.228 1.77 1.77 0 0 0 .406-.81c.03-.163.073-.369.12-.587.31-1.427 1.573-2.475 3.056-2.453q.155.002.304.024l.003-.021.138-1.02a.75.75 0 0 1 .212-.43l6.073-6.085a1.75 1.75 0 0 1 2.475-.003l.593.593a1.75 1.75 0 0 1 .003 2.475l-6.073 6.085a.75.75 0 0 1-.428.213l-1.02.14q.027.166.03.339c.031 2.158-1.825 3.92-3.83 3.92m-.76-1.607c.223.075.474.107.76.107 1.19 0 2.35-1.098 2.331-2.399a.846.846 0 0 0-.832-.831 1.595 1.595 0 0 0-1.568 1.27 25 25 0 0 0-.112.545 3.2 3.2 0 0 1-.58 1.308m4.074-4.42a.25.25 0 0 0 .282.282l.77-.106 5.894-5.906a.25.25 0 0 0 0-.354l-.594-.592a.25.25 0 0 0-.353 0L11.25 9.248z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M2.25 17a.75.75 0 0 1 .75-.75h1a.75.75 0 0 1 .53.22l.465.464a4.25 4.25 0 0 0 6.01 0l.465-.464a.75.75 0 0 1 .53-.22h9a.75.75 0 0 1 0 1.5h-8.69l-.244.245a5.75 5.75 0 0 1-8.132 0l-.245-.245H3a.75.75 0 0 1-.75-.75"
      fill="currentColor"
    />
    <path
      d="M3.364 19.47a.75.75 0 0 0-1.061 1.06 8.29 8.29 0 0 0 11.727 0 .75.75 0 1 0-1.06-1.06 6.793 6.793 0 0 1-9.606 0"
      fill="currentColor"
    />
  </svg>
)
export const IconBrushPress: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBrushpress)
export default IconBrushPress
