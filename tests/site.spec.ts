import { test, expect } from '@playwright/test'

test('the homepage heading is visible before and after hydration', async ({ page, request }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  const html = await (await request.get('/')).text()
  expect(html).toMatch(/<main>.*<h1>[^<]+<\/h1>/s)

  await page.goto('/')
  await page.waitForFunction(() => typeof Reflect.get(window, '___navigate') === 'function')
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(errors).toEqual([])
})
