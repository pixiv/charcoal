# Icon / IconButton / pixiv-icon

`@charcoal-ui/react` の `Icon` は `pixiv-icon` の React ラッパー。
SVG の内容はクライアントで読み込む。SSR で寸法を確保しても、SVG の内容まで SSR されるわけではない。

## Icons 2.0 の登録

標準の登録一覧と `KnownIconType` は Icons 1.0 を参照している。
Icons 2.0 を使う場合は、表示前に `PixivIcon.extend()` で登録し、TypeScript の型も拡張する。
利用側のコードから直接 import するため、`@charcoal-ui/icon-files` も直接依存に加える。

```ts
// register-icons.ts: アプリのエントリーポイントなどから読み込む
import { PixivIcon } from '@charcoal-ui/icons'
import iconsV2 from '@charcoal-ui/icon-files/v2'

type IconV2Names = keyof typeof iconsV2

declare module '@charcoal-ui/icons' {
  interface KnownIconType extends Record<IconV2Names, unknown> {}
}

PixivIcon.extend(iconsV2)
```

これは Icons 2.0 全体を登録する例。既存の型拡張・カスタムアイコン登録がある場合は、
既存の登録処理と統合し、必要なキーを満たすようにする。
型拡張だけでは実行時に表示できず、登録だけでは `name` の型に反映されない。
SSR では `extend()` が何もせずに戻るため、このモジュールをクライアント側でも実行する。
型エラーをキャストで隠す代わりに、登録と型の対応を確認する。

## React の Icon

```tsx
import './register-icons'
import { Icon } from '@charcoal-ui/react'

export function AddButton() {
  return (
    <button type="button" aria-label="追加">
      <Icon name="24/regular/add" aria-hidden="true" />
    </button>
  )
}
```

`Icon` は Custom Element 本体と、寸法確保用の `@charcoal-ui/icons/css/icon.css` を内部で読み込む。
`className` は内部の `class` に渡され、算出サイズは `--charcoal-icon-size` に設定される。
React パッケージの他のコンポーネントを使う場合の共通 CSS 導入は、別途既存の設定に従う。

## React の IconButton

同じ `register-icons.ts` の登録・型拡張を使う。アイコン名は `name` ではなく `icon` に渡す。
ボタンのスタイルには `@charcoal-ui/react` の共通 CSS と、対象プロジェクトのテーマ設定が必要。
共通 CSS はアプリのエントリーポイントなどで一度読み込み、既存の設定があれば再利用する。

```tsx
import './register-icons'
import '@charcoal-ui/react/dist/index.css'
import { IconButton } from '@charcoal-ui/react'

export function PlayButton() {
  return (
    <IconButton
      type="button"
      size="M"
      icon="24/regular/play"
      aria-label="再生"
    />
  )
}

export function ExpandButton() {
  return (
    <IconButton
      type="button"
      size="XS"
      icon="16/regular/chevron.down"
      aria-label="展開"
    />
  )
}
```

| `size`      | ボタン寸法 | アイコン名のサイズ |
| ----------- | ---------- | ------------------ |
| `XS`        | 20 × 20px  | `16/`              |
| `S`         | 32 × 32px  | `24/`              |
| `M`（既定） | 40 × 40px  | `24/`              |

これらは現在のコンポーネントの規約で、絵柄の選択ガイドラインではない。
実装は組み合わせが合わないと警告するため、型チェックだけで正しいサイズと判断しない。
`IconButton` は内部で `pixiv-icon` を描画し、`Icon` を経由しない。
`fixedSize` を内部のアイコンに渡す API はない。サイズを偽った別名で再登録せず、この表に従う。
初期寸法確保用の `icon.css` と Custom Element 登録も必要なので、
`IconButton` だけを使う場合も上記の `register-icons.ts` と次の CSS を読み込む。

```ts
import '@charcoal-ui/icons/css/icon.css'
```

## React を使わない pixiv-icon

```ts
import './register-icons'
import '@charcoal-ui/icons'
import '@charcoal-ui/icons/css/icon.css'
```

```html
<pixiv-icon name="24/regular/add" aria-hidden="true"></pixiv-icon>
```

JSX から直接使う場合も、クラスは `class` 属性で渡す。
`Icon` には React の `className` を渡す。

## サイズ

| 指定                 | Icon                    | pixiv-icon              |
| -------------------- | ----------------------- | ----------------------- |
| 元サイズ             | `name="24/regular/add"` | `name="24/regular/add"` |
| ガイドラインの拡大率 | `scale={2}`             | `scale="2"`             |
| 任意の固定 px 寸法   | `fixedSize={20}`        | `fixed-size="20"`       |

`scale` は全サイズ共通の拡大指定ではない。
`24/` は 1・2・3 倍、`16/`・`20/`・`32/` は元サイズのまま。
Icons 1.0 の `Inline/` は 1 倍で 16px、2 倍で 32px、3 倍では 16px。
任意の寸法が必要なら正の有限数の `fixedSize` / `fixed-size` を使う。
`unsafeNonGuidelineScale` / `unsafe-non-guideline-scale` は非推奨。
複数のサイズ指定を併用せず、目的に合うものを一つ選ぶ。

vanilla HTML で固定寸法を使う場合は、定義前の寸法も確保する。

```html
<pixiv-icon
  name="24/regular/add"
  fixed-size="20"
  style="--charcoal-icon-size: 20px"
  aria-hidden="true"
></pixiv-icon>
```

`Icon fixedSize={20}` ではこの CSS 変数が自動設定される。
`20/` のような元サイズについても、利用バージョンの CSS が定義前に寸法を確保するか確認し、
必要なら CSS 変数を併記する。

## 既存の Icons 1.0 とカスタムアイコン

`24/Add` などの Icons 1.0 は標準登録済みで、追加登録なしで使える。
2.0 への移行で名前を小文字にするだけでは対応付けられないため、一覧と絵柄を確認する。

独自 SVG の追加も `PixivIcon.extend()` を使う。値が文字列なら URL として fetch され、
`() => Promise<string>` なら返された SVG 文字列を描画する。
生の SVG 文字列を URL の代わりに渡さない。
この手順は既存アイコンの選択とは別なので、独自アイコンの追加が必要な依頼でのみ扱う。
