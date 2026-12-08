# SVG を直接描画する React コンポーネント

`@charcoal-ui/icons` の `react/v2` 以下には、SVG を直接返す React コンポーネントがある。
`@charcoal-ui/react` の `Icon` とは別の API。Custom Element の登録や SVG の非同期取得は不要で、
SSR でも SVG の内容が HTML に含まれる。

## Icons 2.0 の例

```tsx
import { IconAdd } from '@charcoal-ui/icons/react/v2/24/regular/Add.js'

export function AddButton() {
  return (
    <button type="button" aria-label="追加">
      <IconAdd aria-hidden="true" />
    </button>
  )
}
```

このパスは `package.json` の `./react/*` export に対応する。拡張子 `.js` を含める。
個別ファイルのパスと export 名はインストール済みの `.d.ts` で確認する。
名前は単純な大文字化で生成せず、実際の export を使う。

| キー                      | 個別 import の末尾                   | export 名           |
| ------------------------- | ------------------------------------ | ------------------- |
| `24/regular/add`          | `react/v2/24/regular/Add.js`         | `IconAdd`           |
| `24/solid/add`            | `react/v2/24/solid/Add.js`           | `IconAddSolid`      |
| `16/regular/chevron.down` | `react/v2/16/regular/ChevronDown.js` | `IconChevronDown16` |

これらは命名例であり、存在しないサイズや variant を補う規則ではない。

## サイズと色

通常の `React.SVGProps<SVGSVGElement>` を受け取る。元のサイズは SVG の `width` / `height` に設定され、
`className`、`style`、`width`、`height`、ARIA 属性などを渡せる。
必要に応じて `width` と `height` を両方指定し、縦横比を保つ。

`scale` / `fixedSize` は `@charcoal-ui/react` の `Icon` 用の API なので使わない。
単色アイコンの色は `color` で制御する。`icon.css` の読み込みはこの方法には不要。

## 既存の Icons 1.0

同じ仕組みが `react/v1` 以下にある。例えば `24/Add` は
`@charcoal-ui/icons/react/v1/24/Add.js` の `IconAdd24`。
Icons 2.0 の export 名とは異なるので、既存コードに合わせて型定義を確認する。
