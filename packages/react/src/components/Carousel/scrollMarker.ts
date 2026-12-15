type Handlers = Readonly<{
  onSelect: () => void
  onArrow: (direction: 'prev' | 'next') => void
}>

// pseudoTarget は TypeScript の DOM 型定義に無い。非対応ブラウザでは常に false。
const isScrollMarker = (e: Event) =>
  (e as { pseudoTarget?: { type: string } | null }).pseudoTarget?.type ===
  '::scroll-marker'

const arrowDirection = (e: KeyboardEvent) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return null
  switch (e.key) {
    case 'ArrowRight':
      return 'next'
    case 'ArrowLeft':
      return 'prev'
    default:
      return null
  }
}

/**
 * scroll-marker.css（オプトイン）の `::scroll-marker` の操作を通知する。
 * Chrome は marker を選ぶとフォーカスを body に戻すため、続く矢印キーは
 * el に届かない。別の場所が押されるかフォーカスされるまで body から拾う。
 */
export const observeScrollMarker = (
  el: HTMLElement,
  { onSelect, onArrow }: Handlers,
) => {
  let selected = false

  const select = (e: Event) => {
    if (!isScrollMarker(e)) return
    selected = true
    onSelect()
  }
  // Enter での選択では click が発火しない
  const selectByKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') select(e)
  }
  const leave = () => {
    selected = false
  }
  const arrow = (e: KeyboardEvent) => {
    if (!selected || e.defaultPrevented || e.target !== document.body) return
    const direction = arrowDirection(e)
    if (direction == null) return
    e.preventDefault()
    onArrow(direction)
  }

  el.addEventListener('click', select, true)
  el.addEventListener('keydown', selectByKey, true)
  window.addEventListener('pointerdown', leave, true)
  window.addEventListener('focusin', leave, true)
  window.addEventListener('keydown', arrow)
  return () => {
    el.removeEventListener('click', select, true)
    el.removeEventListener('keydown', selectByKey, true)
    window.removeEventListener('pointerdown', leave, true)
    window.removeEventListener('focusin', leave, true)
    window.removeEventListener('keydown', arrow)
  }
}
