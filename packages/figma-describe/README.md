# `@charcoal-ui/figma-describe`

> [!WARNING]
> 実験的なパッケージです。出力の文面は予告なく変わります。

Figma のノードを、作るべき構造と素材の一覧にします。値は charcoal の Design Token の名前で書きます。

`prepare-figma-design` skill と同じ出力を、Figma API のレスポンスを自分で取得するサーバーなどから使うためのものです。ネットワークにもファイルにもアクセスしません。

## インストール

```
npm i @charcoal-ui/figma-describe @charcoal-ui/theme
```

## 使い方

```ts
import { describeFigma, indexTokens } from '@charcoal-ui/figma-describe'
import base from '@charcoal-ui/theme/json/base.json' with { type: 'json' }
import light from '@charcoal-ui/theme/json/pixiv-light.json' with { type: 'json' }

const tokens = indexTokens([base, light], { theme: 'light' })

// GET https://api.figma.com/v1/files/:key?ids=110:8609
const { document, components } = await response.json()

const { markdown, spec } = describeFigma({
  document,
  components,
  tokens,
  only: '110:8609',
})
```

- `markdown` は人や AI が読むもの、`spec` は `implement-figma-design` skill の `check-design.mjs` が読むものです。
- `only` を渡すと、そのノード以下だけを書きます。文字色の名前は下に敷かれた面で決まるので、`document` には親も含めて渡してください。`/v1/files/:key?ids=` は親も返しますが、`/v1/files/:key/nodes` は返しません。
- `ids: true` で、各ノードの名前の後に id を書きます。
- `indexTokens` に渡すテーマのファイルは 1 つだけにしてください。同じキーに違う値が入っているためです。
- 画像は `imageRefs(document)` で一覧を取り、保存先を `assets` に渡します。
