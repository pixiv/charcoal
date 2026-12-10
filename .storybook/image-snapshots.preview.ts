import type { Preview } from '@storybook/react-vite'
import { expect } from 'vitest'
import { page } from 'vitest/browser'

export const beforeEach: Preview['beforeEach'] = async ({ parameters }) => {
  const viewport = parameters.vrt?.viewport ?? { width: 1280, height: 720 }
  await page.viewport(viewport.width, viewport.height)
}

export const afterEach: Preview['afterEach'] = async ({ id }) => {
  // Capture the whole story frame so portals rendered outside the canvas appear.
  const style = document.createElement('style')
  style.textContent = 'body { min-height: 100vh; }'
  document.head.append(style)
  try {
    await expect.element(document.body).toMatchScreenshot(id, {
      screenshotOptions: {
        mask: [...document.querySelectorAll('img')],
      },
    })
  } finally {
    style.remove()
  }
}
