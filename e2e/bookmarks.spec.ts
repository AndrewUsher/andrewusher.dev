import { readFile } from 'node:fs/promises'
import { test, expect } from './coverage'

test('shows header and footer links only while posts are bookmarked', async ({
  page,
}) => {
  await page.goto('/blog')
  const button = page.locator('main article').first().getByRole('button')
  const links = page.locator(
    'header a[href="/bookmarks"], footer a[href="/bookmarks"]',
  )
  await expect(button).toBeEnabled()
  await expect(links).toHaveCount(0)

  await button.click()
  await expect(
    page.locator('header').getByRole('link', { name: 'Bookmarks (1)' }),
  ).toBeVisible()
  const footerLink = page
    .locator('footer')
    .getByRole('link', { name: 'Bookmarks' })
  await expect(footerLink).toHaveAttribute('href', '/bookmarks')
  await footerLink.click()
  await page.getByRole('button', { name: /^Remove / }).click()
  await expect(links).toHaveCount(0)
})

test('saves from cards and articles, exports, removes and clears bookmarks', async ({
  page,
}) => {
  await page.goto('/blog')
  const cards = page.locator('main article')
  const first = cards.first()
  const href = await first.locator('h3 a').getAttribute('href')
  await first.getByRole('button').click()
  await expect(page.getByRole('link', { name: 'Bookmarks (1)' })).toBeVisible()
  await first.locator('h3 a').click()
  const button = page.getByRole('button', { name: /^Bookmark / }).first()
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await button.click()
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  await button.click()
  await page.getByRole('link', { name: 'Bookmarks (1)' }).click()
  await expect(page.locator('main li a')).toHaveAttribute('href', href!)
  await page.reload()
  const download = page.waitForEvent('download')
  await page.getByText('Export as Markdown').click()
  expect(await readFile(await (await download).path(), 'utf8')).toContain(
    new URL(href!, page.url()).href,
  )
  await page.getByRole('button', { name: /^Remove / }).click()
  await expect(page.getByText(/No bookmarks yet/)).toBeVisible()
  await page.goto('/blog')
  await cards.first().getByRole('button').click()
  await cards.nth(1).getByRole('button').click()
  await page.getByRole('link', { name: 'Bookmarks (2)' }).click()
  page.once('dialog', (dialog) => dialog.accept())
  await page.getByText('Clear all').click()
  await expect(
    page.locator('header a[href="/bookmarks"], footer a[href="/bookmarks"]'),
  ).toHaveCount(0)
  await expect(page.getByText(/No bookmarks yet/)).toBeVisible()
})

test('keeps missing posts removable without a broken link', async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'bookmarked-posts',
      JSON.stringify([null, { slug: 'missing-post', title: 'Old title' }]),
    ),
  )
  await page.goto('/bookmarks')
  await expect(page.locator('main li')).toContainText(
    'Old title (moved or unavailable)',
  )
  await expect(page.locator('main li a')).toHaveCount(0)
  await page.getByRole('button', { name: 'Remove Old title' }).click()
  await expect(page.getByText(/No bookmarks yet/)).toBeVisible()
})

for (const mode of ['blocked', 'full']) {
  test(`keeps bookmarks in memory when storage is ${mode}`, async ({
    page,
  }) => {
    await page.addInitScript((mode) => {
      if (mode === 'blocked') {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new DOMException('Blocked')
          },
        })
      } else {
        Storage.prototype.setItem = () => {
          throw new DOMException('Full', 'QuotaExceededError')
        }
      }
    }, mode)
    await page.goto('/blog')
    await page.locator('main article').first().getByRole('button').click()
    await expect(
      page.getByRole('link', { name: 'Bookmarks (1)' }),
    ).toBeVisible()
    await expect(
      page
        .getByText(/Browser storage is unavailable/)
        .filter({ visible: true }),
    ).toBeVisible()
  })
}

test('shows the current post title and synchronizes removals across tabs', async ({
  page,
  context,
}) => {
  await page.goto('/blog')
  const link = page.locator('main article h3 a').first()
  const title = await link.innerText()
  await link.evaluate((anchor) => {
    const slug = anchor.getAttribute('href')?.slice('/blog/'.length)
    localStorage.setItem(
      'bookmarked-posts',
      JSON.stringify([{ slug, title: 'Old title' }]),
    )
  })
  await page.reload()
  await expect(page.getByRole('link', { name: 'Bookmarks (1)' })).toBeVisible()
  const list = await context.newPage()
  await list.goto('/bookmarks')
  await expect(list.locator('main li a')).toHaveText(title)
  await list.getByRole('button', { name: /^Remove / }).click()
  await expect(
    page.locator('header a[href="/bookmarks"], footer a[href="/bookmarks"]'),
  ).toHaveCount(0)
})
