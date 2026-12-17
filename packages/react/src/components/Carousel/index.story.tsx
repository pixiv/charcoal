import '@charcoal-ui/icons'
import './scroll-marker.css'
import { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type CSSProperties } from 'react'
import Carousel from '.'

const makeSampleImages = (style: CSSProperties) =>
  Array.from({ length: 6 }, (_, i) => (
    <img
      key={`item-${i + 1}`}
      src="./carousel-sample.png"
      alt="サンプル画像"
      style={{
        objectFit: 'cover',
        display: 'block',
        ...style,
      }}
    />
  ))

// M 用: スライド間隔は gap prop で注入する（既定 args の gap: 24）。
const spacedImages = makeSampleImages({ width: 280, height: 210 })
// S 用: 1 枚全幅ページングのため間隔なし
const fullWidthImages = makeSampleImages({ width: '100%', height: '100%' })

// 横幅が確定したスロット（defaultScroll の初期位置計算と 0.75 ページ送りを確認するため）。
const numberedSlides = Array.from({ length: 20 }, (_, i) => (
  <div
    key={`num-${i + 1}`}
    style={{
      width: 200,
      height: 120,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: i % 2 === 0 ? '#cfe3ff' : '#ffe3cf',
      borderRadius: 8,
      font: 'bold 32px sans-serif',
      color: '#333',
    }}
  >
    {i + 1}
  </div>
))

export default {
  title: 'react/Carousel',
  component: Carousel,
  parameters: {
    layout: 'padded',
  },
  args: {
    children: spacedImages,
    size: 'M',
    hasGradient: false,
    fullWidth: false,
    scrollStep: 0.75,
    gap: 24,
  },
  argTypes: {
    children: { control: false },
    size: {
      control: { type: 'radio' },
      options: ['S', 'M'],
    },
    hasGradient: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    navigationButtons: { control: 'boolean' },
    indicator: { control: 'boolean' },
    nativeIndicator: { control: 'boolean' },
    // react-sandbox 互換コールバックを Actions パネルで確認できるようにする。
    onScroll: { action: 'onScroll' },
    onResize: { action: 'onResize' },
    onScrollStateChange: { action: 'onScrollStateChange' },
    scrollStep: {
      // number は clientWidth に対する比率。関数 (ctx) => px も渡せるが、
      // Controls では数値（比率）のみ操作可能。関数形式は ScrollStepFunction story を参照。
      control: { type: 'range', min: 0.1, max: 1.5, step: 0.05 },
    },
    loop: { control: 'boolean' },
    centerItem: { control: { type: 'number' } },
    gap: {
      // number は px。'1rem' などの CSS 値文字列も渡せる。
      control: { type: 'number' },
    },
  },
} satisfies Meta<typeof Carousel>

export const SizeM: StoryObj<typeof Carousel> = {
  args: { size: 'M' },
}

export const SizeS: StoryObj<typeof Carousel> = {
  args: { size: 'S', children: fullWidthImages, gap: 0 },
}

export const WithGradient: StoryObj<typeof Carousel> = {
  args: { size: 'M', hasGradient: true },
}

export const FullWidth: StoryObj<typeof Carousel> = {
  args: { size: 'M', fullWidth: true },
}

export const NavigationButtonsOnSizeS: StoryObj<typeof Carousel> = {
  args: {
    size: 'S',
    navigationButtons: true,
    children: fullWidthImages,
    gap: 0,
  },
}

export const IndicatorOnSizeM: StoryObj<typeof Carousel> = {
  args: { size: 'M', indicator: true },
}

// 対応ブラウザでは dot が ::scroll-marker になる（scroll-marker.css の読み込みが必要）。
export const NativeIndicator: StoryObj<typeof Carousel> = {
  tags: ['skip-test'],
  args: {
    size: 'S',
    nativeIndicator: true,
    children: fullWidthImages,
    gap: 0,
  },
}

// 横幅が確定したスロット（番号付き）
export const DefaultScrollCenter: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: numberedSlides,
    defaultScroll: { align: 'center' },
  },
}

export const DefaultScrollRight: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: numberedSlides,
    defaultScroll: { align: 'right' },
  },
}

// 遅延読み込み画像（マウント時に幅が未確定）でも初期位置が効くことの確認
export const DefaultScrollCenterAsyncImages: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: spacedImages,
    defaultScroll: { align: 'center' },
  },
}

// 白フェードが見えることの確認用（暗色コンテンツなら白フェードが明確に出る）
const darkTiles = Array.from({ length: 10 }, (_, i) => (
  <div
    key={`dark-${i + 1}`}
    style={{
      width: 220,
      height: 140,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#2a3b8f',
      color: '#fff',
      borderRadius: 4,
      font: 'bold 28px sans-serif',
    }}
  >
    {i + 1}
  </div>
))

export const GradientOnDarkContent: StoryObj<typeof Carousel> = {
  args: { size: 'M', hasGradient: true, children: darkTiles },
}

// scrollStep に関数を渡してフル制御する例（送り量を clientWidth - 48px に固定）。
// Controls の数値スライダーでは表現できない使い方の確認用。
export const ScrollStepFunction: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: numberedSlides,
    scrollStep: ({ clientWidth }) => clientWidth - 48,
  },
}

// scroll-snap を item ごと（mandatory）に。align: start で各アイテムが左端にスナップする。
export const ScrollSnapPerItem: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: numberedSlides,
    scrollSnap: { type: 'mandatory', align: 'start' },
  },
}

// loop: 前後 1 セットずつの clone による無限ループ。centerItem={0} で先頭スライドを初期中央に置く。
export const LoopCenterFirstItem: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: numberedSlides,
    loop: true,
    centerItem: 0,
    indicator: true,
  },
}

// loop のみ（centerItem なし）は実セット先頭の左寄せで開始する。
export const LoopWithoutCenterItem: StoryObj<typeof Carousel> = {
  args: { size: 'M', children: numberedSlides, loop: true },
}

export const LoopSizeS: StoryObj<typeof Carousel> = {
  args: { size: 'S', children: fullWidthImages, loop: true, gap: 0 },
}

// banner 用途のワイドスライド。スロット幅 = 640 + gap 16 = 656px。
const bannerSlides = Array.from({ length: 5 }, (_, i) => (
  <div
    key={`banner-${i + 1}`}
    style={{
      width: 640,
      height: 160,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: ['#2a3b8f', '#8f2a6b', '#2a8f5f', '#8f6b2a', '#5f2a8f'][i],
      color: '#fff',
      borderRadius: 8,
      font: 'bold 32px sans-serif',
    }}
  >
    Banner {i + 1}
  </div>
))

// banner: loop + 先頭中央 + mandatory snap で常に 1 枚が中央に止まる。
// 矢印・キーボードも 1 スロット（656px）ぶんだけ送る。
export const LoopBanner: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    children: bannerSlides,
    loop: true,
    centerItem: 0,
    indicator: true,
    gap: 16,
    scrollSnap: { type: 'mandatory', align: 'center' },
    scrollStep: () => 656,
  },
}

// 全体表示のスライドが同時に 2 枚以上ある幅では、ループの継ぎ目で clone も全体表示される。
// 見えているスライドはどれをクリックしても反応すること（clone を含む）。
function LoopClickableSlidesDemo(args: Parameters<typeof Carousel>[0]) {
  const [clicked, setClicked] = useState<number | null>(null)
  return (
    <>
      <p>最後にクリックしたスライド: {clicked ?? 'なし'}</p>
      <Carousel {...args}>
        {Array.from({ length: 5 }, (_, i) => (
          <a
            key={`link-${i + 1}`}
            href={`#slide-${i + 1}`}
            onClick={(e) => {
              e.preventDefault()
              setClicked(i + 1)
            }}
            style={{
              width: 240,
              height: 120,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: [
                '#2a3b8f',
                '#8f2a6b',
                '#2a8f5f',
                '#8f6b2a',
                '#5f2a8f',
              ][i],
              color: '#fff',
              borderRadius: 8,
              font: 'bold 32px sans-serif',
              textDecoration: 'none',
            }}
          >
            {i + 1}
          </a>
        ))}
      </Carousel>
    </>
  )
}

export const LoopClickableSlides: StoryObj<typeof Carousel> = {
  render: (args) => <LoopClickableSlidesDemo {...args} />,
  args: {
    size: 'M',
    fullWidth: true,
    gap: 24,
    loop: true,
    centerItem: 0,
    scrollSnap: { type: 'proximity', align: 'center' },
  },
}

export const LoopAutoplay: StoryObj<typeof Carousel> = {
  tags: ['skip-test'],
  args: {
    size: 'S',
    children: fullWidthImages,
    loop: true,
    gap: 0,
    autoplay: { interval: 5000 },
  },
}

export const AllControls: StoryObj<typeof Carousel> = {
  args: {
    size: 'M',
    hasGradient: true,
    fullWidth: false,
    navigationButtons: true,
    indicator: true,
  },
}
