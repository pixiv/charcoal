import { render, screen } from '@testing-library/react'
import { TextDensityProvider } from './TextDensityProvider'
import Modal from '../components/Modal'
import DropdownSelector from '../components/DropdownSelector'
import DropdownMenuItem from '../components/DropdownSelector/DropdownMenuItem'
import { NotificationRegion } from '../components/Notification/NotificationRegion'
import type { ToastState } from 'react-stately/useToastState'
import { createRef, type ReactElement } from 'react'

const noop = () => undefined

const toastState = {
  visibleToasts: [{ key: 'toast', content: null }],
  add: () => 'toast',
  close: noop,
  pauseAll: noop,
  resumeAll: noop,
} as unknown as ToastState<null>

const dropdown = (
  <DropdownSelector label="Label" value="1" onChange={noop}>
    <DropdownMenuItem value="1">portal content</DropdownMenuItem>
  </DropdownSelector>
)
const modal = (
  <Modal title="Title" isOpen onClose={noop}>
    portal content
  </Modal>
)
const notification = (
  <NotificationRegion name="toast" state={toastState} position="top">
    portal content
  </NotificationRegion>
)

const portals: [string, string, ReactElement][] = [
  ['DropdownSelector', '.charcoal-popover', dropdown],
  ['Modal', '.charcoal-modal-background', modal],
  ['NotificationRegion', '.charcoal-notification-region', notification],
]

const openPortal = (name: string) => {
  if (name === 'DropdownSelector') screen.getByRole('button').click()
}

it('密度のクラスを付けた div で子を囲む', () => {
  const { container } = render(
    <TextDensityProvider density="default" className="search">
      <p>outer</p>
      <TextDensityProvider density="compact">inner</TextDensityProvider>
    </TextDensityProvider>,
  )

  expect(container.innerHTML).toBe(
    '<div class="ch-text-dn-default search"><p>outer</p><div class="ch-text-dn-compact">inner</div></div>',
  )
})

it('component に渡した要素になり、属性と ref を渡す', () => {
  const ref = createRef<HTMLElement>()
  const onClick = vi.fn()
  render(
    <TextDensityProvider
      density="compact"
      component="section"
      aria-label="results"
      ref={ref}
      onClick={onClick}
    >
      content
    </TextDensityProvider>,
  )
  screen.getByRole('region', { name: 'results' }).click()

  expect(ref.current?.tagName).toBe('SECTION')
  expect(ref.current).toHaveClass('ch-text-dn-compact')
  expect(onClick).toHaveBeenCalledOnce()
})

describe.each(portals)('%s のポータル', (name, selector, element) => {
  it('一番内側の密度を引き継ぐ', async () => {
    const { container } = render(
      <TextDensityProvider density="cozy">
        <TextDensityProvider density="compact">{element}</TextDensityProvider>
      </TextDensityProvider>,
    )
    openPortal(name)
    await screen.findAllByText('portal content')

    const portal = document.querySelector(selector)
    expect(container).not.toContainElement(portal as HTMLElement)
    expect(portal).toHaveClass('ch-text-dn-compact')
    expect(portal).not.toHaveClass('ch-text-dn-cozy')
  })

  it('Provider がなければ密度のクラスを付けない', async () => {
    render(element)
    openPortal(name)
    await screen.findAllByText('portal content')

    expect(document.querySelector(selector)?.className).not.toContain(
      'ch-text-dn-',
    )
  })
})
