import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgBulbshine = (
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
      d="M12 .914a.75.75 0 0 1 .75.75V2.71a.75.75 0 0 1-1.5 0V1.664a.75.75 0 0 1 .75-.75M3.668 4.88a.75.75 0 0 1 1.05-.147l.835.631a.75.75 0 0 1-.905 1.197l-.834-.631a.75.75 0 0 1-.146-1.05m16.664 0c.25.33.184.8-.146 1.05l-.834.63a.75.75 0 1 1-.905-1.196l.834-.63a.75.75 0 0 1 1.05.145"
      fill="currentColor"
    />
    <path
      clipRule="evenodd"
      d="M5.753 11.286a6.247 6.247 0 1 1 9.598 5.273v2.014a2.84 2.84 0 0 1-2.841 2.841h-1.02a2.84 2.84 0 0 1-2.841-2.841v-2.014a6.24 6.24 0 0 1-2.896-5.273M12 6.54a4.747 4.747 0 0 0-2.246 8.93.75.75 0 0 1 .395.661v.479h3.702v-.479a.75.75 0 0 1 .395-.66A4.747 4.747 0 0 0 12 6.54m1.851 11.57H10.15v.464c0 .74.6 1.341 1.341 1.341h1.02c.74 0 1.341-.6 1.341-1.341z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M1.606 10.992a.75.75 0 0 1 .75-.75h1.046a.75.75 0 0 1 0 1.5H2.356a.75.75 0 0 1-.75-.75m18.242 0a.75.75 0 0 1 .75-.75h1.046a.75.75 0 0 1 0 1.5h-1.046a.75.75 0 0 1-.75-.75m-14.15 5.142c.25.33.185.8-.145 1.05l-.668.505a.75.75 0 0 1-.904-1.196l.667-.505a.75.75 0 0 1 1.05.146m12.604 0a.75.75 0 0 1 1.05-.146l.667.505a.75.75 0 0 1-.904 1.196l-.668-.505a.75.75 0 0 1-.145-1.05"
      fill="currentColor"
    />
  </svg>
)
export const IconBulbShine: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgBulbshine)
export default IconBulbShine
