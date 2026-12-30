import { expect, test } from '@playwright/test'

test('Gatsby Link preserves the document and browser history', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/404/')
  const home = page.getByRole('link', { name: 'Return home' })
  await expect(home).toBeVisible()
  await page.waitForFunction(() => typeof Reflect.get(window, '___navigate') === 'function')
  await page.evaluate(() => Reflect.set(window, 'routingProbe', true))
  await home.click()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Gatsby minimal boilerplate' })).toBeVisible()
  await page.goBack()
  await expect(home).toBeVisible()
  await page.goForward()
  await expect(page).toHaveURL('/')
  expect(await page.evaluate(() => Reflect.get(window, 'routingProbe'))).toBe(true)
  expect(errors).toEqual([])
})
