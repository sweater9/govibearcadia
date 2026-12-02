import { expect, test } from '@playwright/test'
import { overflowsHorizontally } from './helpers'

test('the language picker switches the page to Arabic (right to left) or Hindi, remembers it, and English stays the default', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The arcade with no ads.')
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')

  const picker = page.getByRole('contentinfo').getByLabel('Language')
  await picker.selectOption('ar')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ألعاب بلا إعلانات.')
  await expect(page.getByLabel('العب شيئًا الآن')).toBeVisible()
  expect(await overflowsHorizontally(page)).toBe(false)

  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ألعاب بلا إعلانات.')

  await page.getByRole('contentinfo').getByLabel('اللغة').selectOption('hi')
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('बिना विज्ञापनों का आर्केड।')
  await page.getByRole('contentinfo').getByLabel('भाषा').selectOption('en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The arcade with no ads.')
})

test.describe('a browser set to Arabic opens in Arabic', () => {
  test.use({ locale: 'ar-AE' })
  test('first visit follows the browser language', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('ألعاب بلا إعلانات.')
  })
})

test('the online lobby, About and the not-found page follow the chosen language without overflowing', async ({ page }) => {
  await page.goto('/online')
  await page.getByRole('contentinfo').getByLabel('Language').selectOption('ar')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('الغرف على الإنترنت')
  await expect(page.getByRole('button', { name: 'أنشئ غرفة' })).toBeVisible()
  expect(await overflowsHorizontally(page)).toBe(false)
  await page.goto('/about')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('حول الموقع والخصوصية')
  expect(await overflowsHorizontally(page)).toBe(false)
  await page.getByRole('contentinfo').getByLabel('اللغة').selectOption('hi')
  await page.goto('/no-such-page')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('यह पेज आर्केड में नहीं है')
})
