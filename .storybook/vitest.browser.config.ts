import { resolve } from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

const root = resolve(import.meta.dirname, '..')
const visual = process.env.STORYBOOK_VISUAL === '1'
const api = { host: '127.0.0.1', allowWrite: visual, allowExec: false }

export default defineConfig({
  root,
  server: { host: '127.0.0.1' },
  plugins: [
    storybookTest({
      configDir: import.meta.dirname,
      tags: { exclude: ['skip-test'] },
    }),
  ],
  define: {
    'import.meta.env.CHARCOAL_A11Y_MODE': JSON.stringify(
      visual ? 'off' : 'error',
    ),
  },
  css: { postcss: import.meta.dirname },
  test: {
    name: 'storybook',
    // Large icon stories capture and compare a 1280 × 12000 image in CI.
    testTimeout: visual ? 30_000 : undefined,
    exclude: ['**/node_modules/**'],
    api,
    attachmentsDir: '__diff_output__',
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      commands: {
        resizeStorybookViewport: ({ page }, width: number, height: number) =>
          page.setViewportSize({ width, height }),
      },
      instances: [{ browser: 'chromium' }],
      viewport: { width: 1280, height: 720 },
      expect: {
        toMatchScreenshot: {
          // Waiting for two identical captures of a large icon story takes longer than the default 5 s in CI.
          timeout: 20_000,
          comparatorOptions: {
            allowedMismatchedPixelRatio: 0.0002,
            threshold: 0.01,
          },
          resolveScreenshotPath: ({ arg, ext }) =>
            resolve(root, '__image_snapshots__', `${arg}${ext}`),
        },
      },
    },
  },
})
