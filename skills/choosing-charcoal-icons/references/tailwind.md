# Tailwind のアイコンクラス

既存の `createTailwindConfig()` に `iconsV2: true` を指定する。
`iconsV1` / `iconsV2` の既定値はどちらも `false`。
`unstableTokenV2` は色などのデザイントークンの設定で、アイコンとは独立している。

```js
const { createTailwindConfig } = require('@charcoal-ui/tailwind-config')

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,html}'],
  presets: [createTailwindConfig({ version: 'v3', iconsV2: true })],
}
```

これは Tailwind v3 での最小例。既存の theme や他の設定を置き換えず、アイコンのオプションを追加する。
Tailwind 自体の導入やバージョン互換性は対象プロジェクトの設定に従う。
`@charcoal-ui/icons` の import や `PixivIcon.extend()` は不要。

## 名前の変換

Icons 2.0 は `サイズ/variant/名前` のキーを、次の順に変換する。

1. `icon-v2` に名前をつなぐ。名前中の `.` は `-` に置換する。
2. variant が `regular` 以外なら、variant を末尾につなぐ。
3. サイズが `24` 以外なら、サイズを末尾につなぐ。
4. 全体を小文字にする。

| キー                      | クラス                          |
| ------------------------- | ------------------------------- |
| `24/regular/add`          | `icon-v2-add`                   |
| `24/solid/add`            | `icon-v2-add-solid`             |
| `24/regular/chevron.down` | `icon-v2-chevron-down`          |
| `16/regular/chevron.down` | `icon-v2-chevron-down-16`       |
| `16/solid/chevron.down`   | `icon-v2-chevron-down-solid-16` |

変換前に、キーが `@charcoal-ui/icon-files/v2` の一覧に存在することを確認する。

## 表示サイズと色

生成される CSS は `display: inline-block`、`width: 1em`、`height: 1em`、
SVG の data URI を用いた `mask-image`。単色アイコンの背景は `currentColor`。
**キーのサイズは絵柄の種類を選ぶもので、表示寸法を px で固定するものではない。**

```tsx
<button type="button" aria-label="追加">
  <i className="icon-v2-add" style={{ fontSize: 24 }} aria-hidden="true" />
</button>
```

ここでの `24` は例の表示寸法。実際はデザイン指定と既存 UI に合わせる。
クラスや CSS で `font-size`、または `width` / `height` を指定してもよい。
単色アイコンの色は `color` で設定する。
`color` variant は元 SVG の色をそのまま再現するとは限らない。現在の生成処理も mask を使うため、
多色の再現が必要なら SVG を直接描画する方法を検討する。

クラス名は content で検出できる完全な文字列として書く。
`icon-v2-${name}` のように実行時に連結する場合は、使用クラスを列挙したマップなどに変更するか、
対象 Tailwind バージョンに合う方法で生成対象へ追加する。

## 既存の Icons 1.0

`iconsV1: true` で有効になる。`24/Add` → `icon-v1-add`、`16/Add` → `icon-v1-add-16`。
サイズ `24` を省略し、名前の `.` を `-` に置換して全体を小文字にする。
両世代を有効にしても接頭辞が異なるため、クラスは区別できる。
