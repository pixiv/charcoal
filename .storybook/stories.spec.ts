import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { checkA11y, injectAxe } from 'axe-playwright'
import {
  PLAY_FUNCTION_THREW_EXCEPTION,
  SET_CURRENT_STORY,
  STORY_ERRORED,
  STORY_FINISHED,
  STORY_MISSING,
  STORY_THREW_EXCEPTION,
  UNHANDLED_ERRORS_WHILE_PLAYING,
} from 'storybook/internal/core-events'

type StoryIndex = {
  entries: Record<string, { id: string; type: string; tags?: string[] }>
}

type StorybookFrame = typeof globalThis & {
  __STORYBOOK_PREVIEW__: {
    storyStore?: {
      loadStory(options: { storyId: string }): Promise<{
        parameters: {
          vrt?: { viewport?: { width: number; height: number } }
        }
      }>
    }
  }
  __STORYBOOK_ADDONS_CHANNEL__: {
    once(event: string, callback: (value: unknown) => void): void
    emit(event: string, selection: { storyId: string; viewMode: 'story' }): void
  }
}

const storyIndex: StoryIndex = JSON.parse(
  readFileSync(
    new URL('../storybook-static/index.json', import.meta.url),
    'utf8',
  ),
)

const stories = Object.values(storyIndex.entries).filter(
  ({ type, tags }) =>
    type === 'story' && tags?.includes('test') && !tags.includes('skip-test'),
)

async function renderStory(
  page: Page,
  storyId: string,
  mode: 'image' | 'a11y',
) {
  await page.goto('/iframe.html')
  await page.waitForFunction(
    () =>
      (globalThis as StorybookFrame).__STORYBOOK_PREVIEW__?.storyStore
        ?.loadStory &&
      (globalThis as StorybookFrame).__STORYBOOK_ADDONS_CHANNEL__,
  )

  if (mode === 'image') {
    const viewport = await page.evaluate(async (id) => {
      const { storyStore } = (globalThis as StorybookFrame)
        .__STORYBOOK_PREVIEW__
      const story = await storyStore?.loadStory({ storyId: id })
      return story?.parameters.vrt?.viewport
    }, storyId)

    if (viewport) await page.setViewportSize(viewport)
  } else {
    await injectAxe(page)
  }

  await page.evaluate(
    ({ id, finished, select, errors }) =>
      new Promise<void>((resolve, reject) => {
        const channel = (globalThis as StorybookFrame)
          .__STORYBOOK_ADDONS_CHANNEL__
        channel.once(finished, () => resolve())
        for (const error of errors) {
          channel.once(error, (details) => {
            const cause = Array.isArray(details) ? details[0] : details
            const message =
              cause instanceof Error ? cause.message : JSON.stringify(cause)
            reject(new Error(`${id}: ${error} (${message})`))
          })
        }
        channel.emit(select, { storyId: id, viewMode: 'story' })
      }),
    {
      id: storyId,
      finished: STORY_FINISHED,
      select: SET_CURRENT_STORY,
      errors: [
        STORY_ERRORED,
        STORY_MISSING,
        STORY_THREW_EXCEPTION,
        PLAY_FUNCTION_THREW_EXCEPTION,
        UNHANDLED_ERRORS_WHILE_PLAYING,
      ],
    },
  )
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  // Match the settle time used for the existing snapshots.
  await page.waitForTimeout(200)
}

for (const { id } of stories) {
  test(`image snapshot ${id}`, async ({ page }) => {
    await renderStory(page, id, 'image')
    const image = await page.screenshot({
      animations: 'disabled',
      mask: [page.locator('img')],
    })
    expect(image).toMatchSnapshot(`${id}.png`)
  })

  test(`a11y ${id}`, async ({ page }) => {
    await renderStory(page, id, 'a11y')
    await checkA11y(page, '#storybook-root', {
      detailedReport: true,
      detailedReportOptions: { html: true },
    })
  })
}
