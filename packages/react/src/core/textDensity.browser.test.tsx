import '../../../theme/src/css/v1/remap.css'
import '../../../theme/src/css/v2/light.css'
import { render, screen } from '@testing-library/react'
import Button from '../components/Button'
import TextField from '../components/TextField'
import SegmentedControl from '../components/SegmentedControl'
import DropdownSelector from '../components/DropdownSelector'
import DropdownMenuItem from '../components/DropdownSelector/DropdownMenuItem'

type Density = 'compact' | 'default' | 'cozy'

const noop = () => undefined

const fixture = (
  <>
    <Button>M</Button>
    <Button size="S">S</Button>
    <TextField label="field" />
    <SegmentedControl name="auto" data={['auto']} />
    <SegmentedControl name="full" data={['full']} fullWidth />
    <DropdownSelector label="dropdown" value="1" onChange={noop}>
      <DropdownMenuItem value="1">option</DropdownMenuItem>
    </DropdownSelector>
  </>
)

const heightOf = (selector: string) =>
  document.querySelector(selector)?.getBoundingClientRect().height

const measure = () => ({
  buttonM: heightOf('.charcoal-button:not([data-size="S"])'),
  buttonS: heightOf('.charcoal-button[data-size="S"]'),
  textField: heightOf('.charcoal-text-field-container'),
  // scale(0.875) の端数が出る
  textFieldInput: Math.round(heightOf('.charcoal-text-field-input') ?? 0),
  segmented: heightOf('.charcoal-segmented-control'),
  segmentedFull: heightOf('.charcoal-segmented-control[data-full-width]'),
  dropdown: heightOf('.charcoal-dropdown-selector-button'),
})

const fontSizeOf = (text: string) =>
  getComputedStyle(screen.getByText(text)).fontSize

const minimum = {
  buttonM: 40,
  buttonS: 32,
  textField: 40,
  textFieldInput: 40,
  segmented: 32,
  segmentedFull: 32,
  dropdown: 40,
}

const cozy = {
  buttonM: 44,
  buttonS: 32,
  textField: 44,
  textFieldInput: 44,
  segmented: 36,
  segmentedFull: 36,
  dropdown: 44,
}

const root = document.documentElement

afterEach(() => {
  root.className = ''
})

describe('Design Token 2.0', () => {
  beforeEach(() => {
    root.classList.add('ch-token-v2')
  })

  it.each<[Density, string, typeof minimum]>([
    ['compact', '14px', minimum],
    ['default', '16px', minimum],
    ['cozy', '22px', cozy],
  ])(
    '内側の要素に %s を付けると、その文字サイズと高さになる',
    (density, fontSize, heights) => {
      render(<div className={`ch-text-dn-${density}`}>{fixture}</div>)

      expect(fontSizeOf('M')).toBe(fontSize)
      expect(measure()).toEqual(heights)
    },
  )

  it('.ch-token-v2 と同じ要素に付けても効く', () => {
    root.classList.add('ch-text-dn-cozy')
    render(fixture)

    expect(fontSizeOf('M')).toBe('22px')
    expect(measure()).toEqual(cozy)
  })

  it('入れ子では内側のクラスが使われる', () => {
    render(
      <div className="ch-text-dn-compact">
        <Button>outer</Button>
        <div className="ch-text-dn-default">
          <Button>inner</Button>
        </div>
      </div>,
    )

    expect(fontSizeOf('outer')).toBe('14px')
    expect(fontSizeOf('inner')).toBe('16px')
  })
})

describe('Design Token 1.0', () => {
  it.each<Density>(['compact', 'default', 'cozy'])(
    '%s を付けても見た目が変わらない',
    (density) => {
      render(<div className={`ch-text-dn-${density}`}>{fixture}</div>)

      expect(fontSizeOf('M')).toBe('14px')
      expect(measure()).toEqual(minimum)
    },
  )
})
