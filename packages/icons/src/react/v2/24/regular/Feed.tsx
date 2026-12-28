import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgFeed = (props: SVGProps<SVGSVGElement>, ref: Ref<SVGSVGElement>) => (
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
      d="M4.876 2.906a1.97 1.97 0 0 0-1.97 1.97v3.748a1.97 1.97 0 0 0 1.97 1.97h3.748a1.97 1.97 0 0 0 1.97-1.97V4.875a1.97 1.97 0 0 0-1.97-1.97zm-.282 1.97c0-.156.126-.282.282-.282h3.748c.156 0 .282.126.282.281v3.75a.28.28 0 0 1-.282.28H4.876a.28.28 0 0 1-.282-.28zm.282 8.624C3.84 13.5 3 14.34 3 15.376v3.748C3 20.16 3.84 21 4.876 21h3.748c1.036 0 1.876-.84 1.876-1.876v-3.748c0-1.036-.84-1.876-1.876-1.876zM4.5 15.376c0-.208.168-.376.376-.376h3.748c.208 0 .376.168.376.376v3.748a.376.376 0 0 1-.376.376H4.876a.376.376 0 0 1-.376-.376z"
      fill="currentColor"
      fillRule="evenodd"
    />
    <path
      d="M12.25 5.25A.75.75 0 0 1 13 4.5h7A.75.75 0 1 1 20 6h-7a.75.75 0 0 1-.75-.75M13 15a.75.75 0 0 0 0 1.5h7a.75.75 0 1 0 0-1.5zm-.75-6.75A.75.75 0 0 1 13 7.5h3.5a.75.75 0 1 1 0 1.5H13a.75.75 0 0 1-.75-.75M13 18a.75.75 0 0 0 0 1.5h3.5a.75.75 0 1 0 0-1.5z"
      fill="currentColor"
    />
  </svg>
)
export const IconFeed: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgFeed)
export default IconFeed
