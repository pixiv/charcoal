import './scroll-marker.css'
import { userEvent } from 'vitest/browser'
import { render } from '@testing-library/react'
import Carousel, { type CarouselProps } from '.'

const SLIDE_COUNT = 4
const SLIDE_HEIGHT = 160
// dot は幅 8px・間隔 8px、marker group の高さは 40px（scroll-marker.css と同じ値）
const DOT_PITCH = 16
const DOT_CENTER_Y = SLIDE_HEIGHT + 20

const g = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }

function renderCarousel(props?: Partial<CarouselProps>) {
  const onChange = vi.fn()
  const { container } = render(
    <div style={{ width: 400 }}>
      <Carousel size="S" indicator onChange={onChange} {...props}>
        {Array.from({ length: SLIDE_COUNT }, (_, i) => (
          <div key={`slide-${i}`} style={{ height: SLIDE_HEIGHT }}>
            Slide {i}
          </div>
        ))}
      </Carousel>
    </div>,
  )
  const root = container.querySelector('.charcoal-carousel') as HTMLElement
  const clickMarker = (index: number) =>
    userEvent.click(root, {
      position: {
        x: root.clientWidth / 2 + (index - (SLIDE_COUNT - 1) / 2) * DOT_PITCH,
        y: DOT_CENTER_Y,
      },
    })
  const expectLastChange = (index: number, source: string) =>
    vi.waitFor(
      () => {
        expect(onChange).toHaveBeenLastCalledWith({ index, source })
      },
      { timeout: 3000 },
    )
  return { container, onChange, clickMarker, expectLastChange }
}

describe('scroll-marker.css（オプトイン）', () => {
  // trusted な操作とその後の scroll イベントは React の act() 管理外で発火する。
  beforeEach(() => {
    g.IS_REACT_ACT_ENVIRONMENT = false
  })
  afterEach(() => {
    g.IS_REACT_ACT_ENVIRONMENT = true
  })

  it('nativeIndicator を指定しなければ JS の dot のまま動く', async () => {
    const { container, expectLastChange } = renderCarousel()
    const scroller = container.querySelector(
      '.charcoal-carousel__scroller',
    ) as HTMLElement
    expect(
      getComputedStyle(scroller).getPropertyValue('scroll-marker-group'),
    ).toBe('none')
    const dots = container.querySelectorAll(
      '.charcoal-carousel__indicator__item',
    )
    expect(dots[2].checkVisibility()).toBe(true)
    await userEvent.click(dots[2])
    await expectLastChange(2, 'indicator')
  })

  it('nativeIndicator を指定すると JS の dot を隠す', () => {
    const { container } = renderCarousel({ nativeIndicator: true })
    const dot = container.querySelector('.charcoal-carousel__indicator__item')
    expect(dot?.checkVisibility()).toBe(false)
  })

  it('marker のクリックは source=indicator で発火する', async () => {
    const { onChange, clickMarker, expectLastChange } = renderCarousel({
      nativeIndicator: true,
    })
    await clickMarker(2)
    await expectLastChange(2, 'indicator')
    expect(onChange).toHaveBeenCalledOnce()
  })

  it.each([
    { name: 'Enter', key: '{Enter}' },
    { name: 'Space', key: ' ' },
  ])(
    'marker を $name で選ぶと source=indicator で発火する',
    async ({ key }) => {
      const { expectLastChange } = renderCarousel({ nativeIndicator: true })
      await userEvent.keyboard(`{Tab}{Tab}{Tab}${key}`)
      await expectLastChange(2, 'indicator')
    },
  )
})
