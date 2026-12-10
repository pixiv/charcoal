import { defineConfig } from '@playwright/test'

export default defineConfig({
  testMatch: 'stories.spec.ts',
  outputDir: '../__diff_output__',
  snapshotPathTemplate: '../__image_snapshots__/{arg}{ext}',
  workers: 2,
  fullyParallel: true,
  reporter: 'list',
  expect: {
    toMatchSnapshot: {
      maxDiffPixelRatio: 0.0002,
      threshold: 0.01,
    },
  },
  use: { baseURL: 'http://127.0.0.1:6006' },
  webServer: {
    command: 'http-server storybook-static --port 6006 --silent',
    cwd: '..',
    url: 'http://127.0.0.1:6006/index.json',
  },
})
