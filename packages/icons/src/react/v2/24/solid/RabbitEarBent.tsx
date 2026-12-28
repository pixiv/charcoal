import * as React from 'react'
import type { SVGProps } from 'react'
import { Ref, forwardRef } from 'react'
const SvgRabbitearBent = (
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
      d="M8.52 1.5c-1.058 0-1.858.605-2.367 1.409-.5.79-.761 1.818-.803 2.879-.07 1.758.455 3.816 1.788 5.338-1.87 1.198-3.153 3.102-3.153 5.429 0 2.167.928 3.792 2.57 4.776 1.502.9 3.448 1.169 5.404 1.169 1.957 0 3.903-.27 5.405-1.17 1.642-.983 2.57-2.608 2.57-4.775q0-.56-.102-1.092a2.7 2.7 0 0 1-1.192.02c-.698-.14-1.333-.529-1.9-1.056-.78-.726-1.556-1.831-2.324-3.359l.474-.474c.516 1.065 1.17 2.14 1.875 2.954.469.541 1.014 1.03 1.613 1.286.642.276 1.38.287 2.034-.204.863-.647 1.004-1.634.827-2.52-.174-.868-.663-1.772-1.269-2.568a9.9 9.9 0 0 0-2.202-2.117c-.797-.547-1.722-.969-2.62-.969-1.285 0-1.975.969-2.325 1.776-.218.5-.357 1.05-.451 1.517a10 10 0 0 0-1.105.018 17 17 0 0 1-.144-1.7 71 71 0 0 1-.036-1.081c-.016-.58-.032-1.167-.067-1.693-.058-.867-.173-1.76-.494-2.452-.167-.358-.406-.702-.757-.956A2.1 2.1 0 0 0 8.521 1.5m.718 15.151a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7.442 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)
export const IconRabbitEarBentSolid: ReturnType<
  typeof React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>
> = forwardRef(SvgRabbitearBent)
export default IconRabbitEarBentSolid
