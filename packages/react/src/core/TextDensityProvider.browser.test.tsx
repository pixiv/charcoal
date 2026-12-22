import '../../../theme/src/css/v1/remap.css'
import '../../../theme/src/css/v2/light.css'
import { render, screen } from '@testing-library/react'
import { TextDensityProvider } from './TextDensityProvider'
import Button from '../components/Button'
import DropdownSelector from '../components/DropdownSelector'
import DropdownMenuItem from '../components/DropdownSelector/DropdownMenuItem'

const noop = () => undefined

const fontSizeOf = (text: string) =>
  getComputedStyle(screen.getByText(text)).fontSize

afterEach(() => {
  document.documentElement.classList.remove('ch-token-v2')
})

describe('Design Token 2.0', () => {
  beforeEach(() => {
    document.documentElement.classList.add('ch-token-v2')
  })

  it('囲んだ範囲の文字が密度に合わせて変わる', () => {
    render(
      <TextDensityProvider density="cozy">
        <Button>cozy</Button>
      </TextDensityProvider>,
    )

    expect(fontSizeOf('cozy')).toBe('22px')
  })

  it('入れ子では一番内側の密度になる', () => {
    render(
      <TextDensityProvider density="compact">
        <Button>outer</Button>
        <TextDensityProvider density="default">
          <Button>inner</Button>
        </TextDensityProvider>
      </TextDensityProvider>,
    )

    expect(fontSizeOf('outer')).toBe('14px')
    expect(fontSizeOf('inner')).toBe('16px')
  })

  it('開いたメニューもトリガーと同じ密度になる', async () => {
    render(
      <TextDensityProvider density="compact">
        <DropdownSelector label="dropdown" value="1" onChange={noop}>
          <DropdownMenuItem value="1">option</DropdownMenuItem>
        </DropdownSelector>
      </TextDensityProvider>,
    )
    screen.getByRole('button', { name: 'dropdown' }).click()

    await screen.findByRole('option', { name: 'option' })
    const label = document.querySelector(
      '.charcoal-popover .charcoal-dropdown-selector-menu-item',
    )
    if (label === null) throw new Error('menu item not found')
    expect(getComputedStyle(label).fontSize).toBe('14px')
  })
})

describe('Design Token 1.0', () => {
  it('密度を指定しても文字が変わらない', () => {
    render(
      <TextDensityProvider density="cozy">
        <Button>cozy</Button>
      </TextDensityProvider>,
    )

    expect(fontSizeOf('cozy')).toBe('14px')
  })
})
