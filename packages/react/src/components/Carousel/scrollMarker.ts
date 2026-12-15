// pseudoTarget は TypeScript の DOM 型定義に無い。非対応ブラウザでは常に false。
const isScrollMarker = (e: Event) =>
  (e as { pseudoTarget?: { type: string } | null }).pseudoTarget?.type ===
  '::scroll-marker'

/** scroll-marker.css（オプトイン）の `::scroll-marker` を選ぶ操作かどうか。 */
export const isScrollMarkerSelect = (e: MouseEvent | KeyboardEvent) =>
  isScrollMarker(e) &&
  // キーボードでの選択では click が発火しない
  (e.type === 'click' || ('key' in e && (e.key === 'Enter' || e.key === ' ')))
