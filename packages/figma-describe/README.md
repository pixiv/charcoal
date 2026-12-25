# `@charcoal-ui/figma-describe`

> [!WARNING]
> 実験的なパッケージです。出力の文面は予告なく変わります。

Figma のノードを、作るべき構造と素材の一覧にします。値は charcoal の Design Token の名前で書きます。

`prepare-figma-design` skill と同じ出力を、Figma API のレスポンスを自分で取得するサーバーなどから使うためのものです。ネットワークにもファイルにもアクセスしません。

## インストール

```
npm i @charcoal-ui/figma-describe
```

## 使い方

```ts
import { charcoalTokens, describeFigma } from '@charcoal-ui/figma-describe'

// GET https://api.figma.com/v1/files/:key?ids=110:8609
const { document, components } = await response.json()

const { markdown, spec } = describeFigma({
  document,
  components,
  tokens: charcoalTokens('light'),
  only: '110:8609',
})
```

- `markdown` は人や AI が読むもの、`spec` は `implement-figma-design` skill の `check-design.mjs` が読むものです。
- `charcoalTokens` は `@charcoal-ui/theme/tokens/pixiv-light.json`・`pixiv-dark.json` を、このパッケージと同じバージョンのものでビルド時に取り込んでいます。値はこのトークン名で書きます。`tokens` を渡さなければ値をそのまま書きます。
- `only` を渡すと、そのノード以下だけを書きます。リンクの `110-8609` の形でも受け付けます。文字色の名前は下に敷かれた面で決まるので、`document` には親も含めて渡してください。`/v1/files/:key?ids=` は親も返しますが、`/v1/files/:key/nodes` は返しません。
- `ids: true` で、各ノードの名前の後に id を書きます。
- 画像は `imageRefs(document)` で一覧を取り、保存先を `assets` に渡します。
- charcoal 以外のデザインシステムでは、Style Dictionary の JSON を `indexTokens(files, { theme })` に渡して `tokens` にします。テーマのファイルは 1 つだけにしてください。同じキーに違う値が入っているためです。
