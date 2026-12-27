import { test, expect } from './coverage'

for (const listing of ['/', '/projects']) {
  test(`opens a project from ${listing} and returns to the directory`, async ({
    page,
  }) => {
    await page.goto(listing)
    const link = page.getByRole('link', { name: 'Huedini', exact: true })
    const cover = page.locator('article').filter({ has: link }).getByRole('img')
    await cover.scrollIntoViewIfNeeded()
    await expect(cover).toHaveAttribute('alt', /Huedini/)
    await expect
      .poll(() =>
        cover.evaluate((img) => (img as HTMLImageElement).naturalWidth)
      )
      .toBeGreaterThan(0)
    await link.click()
    await expect(page).toHaveURL(/\/projects\/huedini\/?$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Huedini')
    const images = page.locator('article img')
    await expect(images).toHaveCount(3)
    await expect(images.nth(1)).toHaveAttribute('alt', /turquoise/)
    await expect(images.nth(2)).toHaveAttribute('alt', /135 degrees/)
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded()
      await expect
        .poll(() =>
          image.evaluate((img) => (img as HTMLImageElement).naturalWidth)
        )
        .toBeGreaterThan(0)
    }
    await page.getByRole('link', { name: 'Back to projects' }).click()
    await expect(page).toHaveURL(/\/projects\/?$/)
  })
}

test('uses frontmatter slugs and returns 404 for missing projects', async ({
  request,
}) => {
  for (const slug of ['az', 'qrgen']) {
    expect((await request.get(`/projects/${slug}`)).status()).toBe(200)
  }
  expect((await request.get('/projects/unknown-project')).status()).toBe(404)
})
