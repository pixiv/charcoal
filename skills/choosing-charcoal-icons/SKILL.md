---
name: choosing-charcoal-icons
description: Charcoal のアイコン名を選ぶときに使う。Icons 1.0 の名前（`24/Add` のような `サイズ/名前`）は多くが塗りの旧絵柄で、記憶している名前の絵柄がデザインと一致するとは限らない。線画のアイコンは Icons 2.0 の `regular`（`24/regular/add` のような `サイズ/regular/名前`）にあり、@charcoal-ui/react の Icon・IconButton や pixiv-icon で使うには実行時の登録と型拡張が必要。Figma やスクリーンショットのデザインにあるアイコンを Icon・IconButton・pixiv-icon・React SVG で実装する前、アイコン名の型エラー（is not a valid icon name）、Loader was not found、アイコンが空白になる問題の修正にも使う。
---

# Charcoal のアイコンを選ぶ

**デザインの指定があれば、世代を問わずデザインと同じ絵柄を使う。**
照合の手順は[デザインと絵柄を照合する](#デザインと絵柄を照合する)を参照する。

**デザインの指定がない新規実装では Icons 2.0 を推奨する。** 既存 UI の変更では、周辺のアイコンの世代・表示方法と
依頼内容を確認する。アイコン追加だけを理由に、既存 UI 全体を移行しない。

## 実装・修正の前に確認すること

- 名前はインストール済みパッケージの一覧で確認する。`play`・`search` のような省略名や、
  存在しないサイズ・variant を作らない。確認先は[実在する候補を探す](#実在する候補を探す)を参照する。
- `Icon`・`IconButton`・`pixiv-icon` で Icons 2.0 を使うには、実行時の追加登録と
  TypeScript の型拡張が必要。名前が一覧にあっても、登録前には表示できない。
  [登録・型拡張の手順](references/custom-element.md)を読む。
- アイコン名の型エラーを `as never`・`as any` などで隠さず、名前・型拡張・実行時登録を確認する。
- 型エラーを、型が通る別の名前（別の世代や別の絵柄）へ差し替えて解消しない。名前が通っても絵柄が変わる。
  2.0 の名前で型エラーが出たら、まず登録と型拡張が済んでいるかを疑う。
- [React SVG](references/react-svg.md) と [Tailwind](references/tailwind.md) は Custom Element の
  追加登録を必要としない。使う表示方法の手順に従う。

Icons 2.0 はアイコンセットの世代であり、パッケージのメジャーバージョンや Design Token 2.0 とは別。
テーマ CSS の読み込みや `unstableTokenV2: true` の設定では、Custom Element の Icons 2.0 は登録されない。

## 選ぶ順番

1. プロジェクトの依存バージョンと既存の import、Tailwind 設定、`PixivIcon.extend()` を確認する。
2. 下の表で表示方法を選び、該当する参照だけを読む。
3. インストール済みパッケージから候補を探す。
   - デザインの指定がある場合は、Icons 2.0 と 1.0 の両方から、デザインと同じ絵柄を探す。
   - デザインの指定がない場合は、Icons 2.0 を検索し、適切な候補が見つからなければ Icons 1.0 を検索する。
   - どちらの場合も、登録の手間やビルドの通りやすさを世代を選ぶ理由にしない。
     用途に合う候補と必要なサイズ・variant が実在するか調べる。
4. デザインの指定がある場合は、[デザインと絵柄を照合する](#デザインと絵柄を照合する)の手順で候補を一つに絞る。
   指定がなければ、SVG または既存のプレビューで絵柄を確認する。
5. 正規名と提供された API で実装し、型チェックとビルドを行う。ブラウザ確認は下の推奨項目に従い、未実施なら報告する。

## 表示方法を選ぶ

| 方法                                    | 選ぶ場面                                                                              | 詳細                                                         |
| --------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| SVG を直接描画する React コンポーネント | React で SVG を直接出力したい。SSR 時にも SVG の内容を出力したい                      | [references/react-svg.md](references/react-svg.md)           |
| Tailwind のアイコンクラス               | 既存 UI が Tailwind のクラスでアイコンを表示している、または CSS の mask で表示したい | [references/tailwind.md](references/tailwind.md)             |
| `@charcoal-ui/react` の `Icon`          | 既存の `Icon` API に合わせたい。`className` や `fixedSize` を使う                     | [references/custom-element.md](references/custom-element.md) |
| `@charcoal-ui/react` の `IconButton`    | アイコンだけの操作ボタンを、提供されたサイズ・状態の API で表示したい                 | [references/custom-element.md](references/custom-element.md) |
| `@charcoal-ui/icons` の `pixiv-icon`    | React に依存せず Custom Element で表示したい                                          | [references/custom-element.md](references/custom-element.md) |

デザインや設計資料が表示方法を指定している箇所は、その方法で実装する。
例えば Figma の `Icon Button` インスタンスは `IconButton`、設計資料が `Icon` と対応付けたアイコンは `Icon` で実装する。
指定がなく、既存 UI に合わせる表示方法もない新規画面では、React SVG を既定にする。React SVG は 2.0 と 1.0 の両方を扱える。
標準登録だけで表示できるという理由で、デザインと違う世代の絵柄を選ばない。
`Icon`・`IconButton`・`pixiv-icon` で Icons 2.0 を使うときは、次の `register-icons.ts` を作り、
アイコンを描くファイルから読み込む。標準の登録と `KnownIconType` は Icons 1.0 だけなので、
これがないと 2.0 のキーは型エラーになり、実行時も表示されない。

```ts
// src/register-icons.ts
import { PixivIcon } from '@charcoal-ui/icons'
import iconsV2 from '@charcoal-ui/icon-files/v2'

type IconV2Names = keyof typeof iconsV2

declare module '@charcoal-ui/icons' {
  interface KnownIconType extends Record<IconV2Names, unknown> {}
}

PixivIcon.extend(iconsV2)
```

```tsx
import './register-icons'
import { Icon, IconButton } from '@charcoal-ui/react'

<Icon name="24/regular/search" aria-hidden="true" />
<IconButton icon="24/regular/add" aria-label="追加" />
```

既存の型拡張やカスタムアイコンの登録がある場合、SSR の場合、`@charcoal-ui/icon-files` を直接依存に加える手順は
[references/custom-element.md](references/custom-element.md) を読む。

## 実在する候補を探す

利用側では `node_modules/@charcoal-ui/`、このリポジトリでは `packages/` 以下を調べる。
バージョン差があるため、利用側にインストールされたファイルを優先する。

| 調べるもの                       | 利用側の確認先                                                       |
| -------------------------------- | -------------------------------------------------------------------- |
| Icons 2.0 の名前                 | `node_modules/@charcoal-ui/icon-files/v2/src/index.d.ts`             |
| Icons 1.0 の名前                 | `node_modules/@charcoal-ui/icon-files/src/index.d.ts`                |
| React コンポーネントの export 名 | `node_modules/@charcoal-ui/icons/react/v2/index.d.ts`（1.0 は `v1`） |
| Icons 2.0 の絵柄                 | `node_modules/@charcoal-ui/icon-files/v2/svg/`                       |
| Icons 1.0 の絵柄                 | `node_modules/@charcoal-ui/icon-files/svg/`                          |

**独自 SVG を作る前に、まず Icons 2.0、適切な候補が見つからなければ Icons 1.0 を検索する。**
design-spec や生成された資料に「Charcoal にない」「未収録」と書かれていても、その判定を
インストール済みの一覧で検証する。完全一致がなければ、用途・形状・類義語でも探す。

例えば検索操作なら `search` / `Search`、お気に入りなら `heart` / `like`、
保存なら `bookmark`、顔なら `face` / `smile`、再生なら `play` を候補の検索語にする。
検索語は用途への公式な割り当てではなく、候補を見つけるための手掛かり。

```sh
# 利用側の例。先に 2.0 を検索し、適切な候補がなければ 1.0 を検索する
rg -n -i 'heart|like|bookmark|face|smile|play' node_modules/@charcoal-ui/icon-files/v2/src/index.d.ts
# 1.0 を調べる場合
rg -n -i 'heart|like|bookmark|face|smile|play' node_modules/@charcoal-ui/icon-files/src/index.d.ts
```

このリポジトリの Icons 2.0 には `24/regular/heart`・`bookmark`・`face`・`play` と、
それぞれの `solid` variant が存在する。利用側でも同じ収録状況か確認する。
日本語の用途から候補を探す場合も、英語の動作・対象名を検索語にして、見つかった絵柄を確認する。
別のサイズを拡縮して使うか、別候補を使うかは、デザイン指定や既存 UI に基づいて判断する。

Icons 2.0 のキーは `24/regular/add`、`24/solid/add` のように
`サイズ/variant/名前`。Icons 1.0 は `24/Add` のように `サイズ/名前`。
React の export 名と Tailwind のクラス名は、それぞれの参照で確認する。

## デザインと絵柄を照合する

デザインの指定がある場合、目標はデザインと同じ絵柄を Charcoal の既存アイコンで再現すること。
世代は絵柄の結果として決まる。デザインが 1.0 の絵柄なら 1.0 を使い、2.0 の推奨を理由に絵柄を変えない。

名前が用途に合っていても、絵柄が違えば不一致として扱う。
例えば `24/Upload`（1.0、雲と矢印の塗り）と `24/regular/upload`（2.0、矢印と下線の線画）は、
名前が同じでも別の絵柄。逆に、ボタンのラベルが「通知」でも、メニューの絵柄（`24/Menu` など）を当てない。

フレームやレイヤーの名前（`Notification Bell` など）は、Figma でも design-spec.md のような生成資料でも
配置の説明であり、絵柄の根拠にしない。名前が示す絵柄と画像の絵柄が違えば、画像に合わせる。

Figma MCP でノードを読めるときは、アイコンのインスタンスが参照するメインコンポーネントの名前と
variant（`Size=24, Theme=Regular` など）を読み、そこからキーを決める。

スクリーンショットしかないときは、次の順で照合する。

1. このスキルの `bin/match-icon.mjs` で、アイコンごとに候補を順位付けする。プロジェクトのルートで実行し、
   design-spec.md にあるアイコンのインスタンス（またはそれを囲むアイコンボタン）の位置と大きさを `x,y,w,h` で渡す。

   ```sh
   node <このスキルのディレクトリ>/bin/match-icon.mjs design.png 120,16,40,40 600,280,44,44@44
   ```

   インストール済みの Icons 2.0（`regular`・`solid`）と Icons 1.0 をすべて描画し、デザインの絵柄との重なりで
   順位を付ける。線画か塗りか、線の太さも順位に表れる。描画サイズは絵柄の大きさに合わせて自動で調整する。
   ボタンの用途や枠の名前から思い付いた名前ではなく、この順位の上位から選ぶ。
   依存パッケージは不要（Node だけで PNG を読み、SVG を描画する）。

2. 上位の候補が僅差のときは、参照画像からアイコンを切り出し、
   候補の SVG（Icons 2.0 の `regular` と `solid`、Icons 1.0）を描画して並べる。
3. 次の点を比べる。
   - 線画か塗りか。2.0 なら線画は `regular`、塗りは `solid` を候補にする。1.0 は塗りの絵柄が多い。
   - 外形。円・四角の枠の有無、矢印の向き、下線や雲のような付属形状。
   - 線の太さ。1.0 の絵柄は 2.0 の `regular` より線が太い。例えば `24/Close`（1.0）と `24/regular/x`（2.0）はどちらも × だが、`24/Close` は太く `24/regular/x` は細い。外形が同じでも太さが違えば別の絵柄として扱う。
4. 一致しない場合は、同じ用途の類義語（通知なら `bell`・`message`・`mail` など）で検索し直す。
5. 一致する候補が見つからない場合は、近い候補とどこが違うかを作業結果に記載する。

線画か塗りかで `regular` / `solid` を選ぶのはデザインへの照合であり、下の選択ガイドラインとは別。

## 登録名と独自実装

- Icons 2.0 は `24/regular/play` のような正規名で使う。v1 の `24/Play` などへ上書き登録したり、
  別名を付けたりしない。
- サイズ変更のために、別サイズを示す名前で登録し直さない。`Icon` の `fixedSize`、
  React SVG の `width` / `height`、Tailwind の表示寸法など、各方法の API を使う。
  `IconButton` はコンポーネントのサイズ規約に従う。
- 適切な既存アイコンがあればそれを使い、CSS の枠線や疑似要素を重ねて形状を補正しない。
- 上記の探索を経ても既存アイコンで表現できない場合に、独自 SVG を作成する。
  独自実装を採用した理由を作業結果に記載する。
- 通常のアイコン利用で、SVG 文字列の直接挿入を標準手順にしない。

## 絵柄の選択ガイドライン（後日追加）

用途と絵柄の対応、`regular` / `solid` の使い分け、用途ごとの推奨サイズは現時点では未策定。
**この節はガイドラインの追加先であり、現在の選択ルールを定義するものではない。**

ガイドラインが追加されるまでは、指定されたデザインと周辺 UI に合わせる。
指定がなく複数候補が残る場合は、採用した候補と理由を示す。
例えば「選択中は必ず solid」のような共通ルールを推測で作らない。

## 色とアクセシビリティ

単色アイコンの多くは `currentColor` を使うため、CSS の `color` で指定する。
アイコン色は `icon` 系トークンから選ぶ。既存の `choosing-charcoal-tokens` が利用できる場合は
その色のガイドラインを参照する。カラーアイコンを単色アイコンと同じ仕組みだと決めつけない。

装飾アイコンには `aria-hidden="true"` を指定する。
アイコンだけのボタン・リンクには、操作対象であるボタン・リンク側に `aria-label` などで名前を付ける。
SVG のコンポーネント名やアイコンのキーを、利用者に伝える名前の代わりにしない。

## 実装後の確認

- Icons 2.0 のキー・React export・Tailwind クラスを混同していないか。
- 使ったアイコンごとに、デザインのどの部分と照合したか、デザインの指定がなければ選んだ理由を作業結果に記載したか。
- 型チェックとビルドが通るか。
- `Icon`・`IconButton`・`pixiv-icon` では、追加登録がクライアントの表示前に実行される構成か。
  初期描画の寸法確保も確認する。
- Tailwind では、クラスが content の検出対象となり、CSS が生成されるか。

ブラウザで次を確認することを推奨する。

- アイコンが実際に表示されるか。サイズ・色・初期描画に問題がないか。
- 参照デザインがある場合、描画結果のアイコン部分を参照画像と並べて、線画か塗りか・外形が一致するか。
  画面全体の見た目のスコアは小さなアイコンの差を拾わないため、その代わりにしない。
- アイコンに関連する読み込みエラーがないか。
- アイコンボタンに操作内容を表すアクセシブルな名前があるか。

ブラウザ確認を未実施の場合は、作業結果にその旨を明記する。
型チェックやビルドの成功を、表示確認済みの根拠にしない。

README や古い利用例と食い違う場合は、対象バージョンの実装・型定義・同梱ドキュメントを確認する。
現在の収録アイコンは JS として配布されるため、古い例を根拠に SVG 用のバンドラ設定を追加しない。
