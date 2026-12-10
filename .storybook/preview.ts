// @ts-nocheck
import themeDecorator from './theme-decorator'
import { DocsContainer } from './docs-container'

import './global.css'
// vanilla HTML で <pixiv-icon> を使う docs / stories でも layout shift を防ぐ
import '@charcoal-ui/icons/css/icon.css'

/** @type  */
export const parameters = {
  actions: { argTypesRegex: '^on[A-Z0-9].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  viewMode: 'docs',
  a11y: { test: import.meta.env.CHARCOAL_A11Y_MODE ?? 'todo', context: 'body' },
  docs: {
    container: DocsContainer,
    codePanel: true,
  },
}

export const decorators = [themeDecorator]
export const initialGlobals = { theme: 'light' }

export const globalTypes = {
  theme: {
    description: 'Charcoal color scheme',
    toolbar: {
      icon: 'circlehollow',
      items: [
        { value: 'light', title: 'Light' },
        { value: 'dark', title: 'Dark' },
      ],
    },
  },
}

export const tags = ['autodocs']
