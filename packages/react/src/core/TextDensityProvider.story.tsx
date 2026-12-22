import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from '../components/Button'
import DropdownSelector from '../components/DropdownSelector'
import DropdownMenuItem from '../components/DropdownSelector/DropdownMenuItem'
import SegmentedControl from '../components/SegmentedControl'
import TextField from '../components/TextField'
import { TextDensityProvider } from './TextDensityProvider'

export default {
  title: 'react/TextDensityProvider',
  component: TextDensityProvider,
  parameters: { tokenVersion: 'v2' },
} satisfies Meta<typeof TextDensityProvider>

const Example = () => (
  <>
    <Button>Button M</Button>
    <Button size="S">Button S</Button>
    <TextField label="TextField" placeholder="TextField" />
    <SegmentedControl name="SegmentedControl" data={['One', 'Two']} />
    <DropdownSelector
      label="DropdownSelector"
      value="1"
      onChange={() => undefined}
    >
      <DropdownMenuItem value="1">Option 1</DropdownMenuItem>
      <DropdownMenuItem value="2">Option 2</DropdownMenuItem>
    </DropdownSelector>
  </>
)

export const Densities: StoryObj<typeof TextDensityProvider> = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      {(['compact', 'default', 'cozy'] as const).map((density) => (
        <TextDensityProvider
          key={density}
          density={density}
          style={{ display: 'grid', gap: 8, justifyItems: 'start', width: 320 }}
        >
          <Example />
        </TextDensityProvider>
      ))}
    </div>
  ),
}

export const Nested: StoryObj<typeof TextDensityProvider> = {
  render: () => (
    <TextDensityProvider density="default">
      <Button>default</Button>
      <TextDensityProvider density="compact">
        <Button>compact</Button>
      </TextDensityProvider>
    </TextDensityProvider>
  ),
}
